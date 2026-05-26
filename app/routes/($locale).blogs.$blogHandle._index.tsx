import {Link, useLoaderData} from 'react-router';
import type {Route} from './+types/blogs.$blogHandle._index';
import {Image, getPaginationVariables} from '@shopify/hydrogen';
import type {ArticleItemFragment} from 'storefrontapi.generated';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';

export const meta: Route.MetaFunction = ({data}) => {
  return [{title: `Hydrogen | ${data?.blog.title ?? ''} blog`}];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
const MOCK_BLOG = {
  title: 'The Journal',
  handle: 'journal',
  articles: {
    nodes: [
      {
        id: 'mock-art-1',
        title: 'Step Eco-Forward: The Making of Our Organic Knit Sneakers',
        handle: 'eco-forward-knit-sneakers',
        publishedAt: '2026-05-24T12:00:00Z',
        blog: { handle: 'journal' },
        tags: ['SUSTAINABILITY'],
        image: {
          url: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop',
          altText: 'Organic Knit Sneaker detail',
          width: 800,
          height: 533
        }
      },
      {
        id: 'mock-art-2',
        title: 'Reclaiming Waste: Transforming Marine Plastics into Premium Soles',
        handle: 'transforming-marine-plastics',
        publishedAt: '2026-05-18T12:00:00Z',
        blog: { handle: 'journal' },
        tags: ['SUSTAINABILITY'],
        image: {
          url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop',
          altText: 'Recycled Ocean Plastic Soles',
          width: 800,
          height: 533
        }
      },
      {
        id: 'mock-art-3',
        title: 'A Circular Economy: Why Recyclable Footwear Matters',
        handle: 'circular-economy-recyclable-footwear',
        publishedAt: '2026-05-12T12:00:00Z',
        blog: { handle: 'journal' },
        tags: ['SUSTAINABILITY'],
        image: {
          url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop',
          altText: 'Sustainable sneakers in daylight',
          width: 800,
          height: 533
        }
      }
    ],
    pageInfo: {
      hasPreviousPage: false,
      hasNextPage: false,
      endCursor: '',
      startCursor: ''
    }
  }
};

async function loadCriticalData({context, request, params}: Route.LoaderArgs) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 4,
  });

  if (!params.blogHandle) {
    throw new Response(`blog not found`, {status: 404});
  }

  let blog = null;
  try {
    const response = await context.storefront.query(BLOGS_QUERY, {
      variables: {
        blogHandle: params.blogHandle,
        ...paginationVariables,
      },
    });
    blog = response.blog;
  } catch (err) {
    console.error('Shopify query error for blog:', err);
  }

  // If no blog exists in Shopify yet, gracefully fall back to the beautiful mock blog
  if (!blog || !blog.articles) {
    return {blog: MOCK_BLOG};
  }

  redirectIfHandleIsLocalized(request, {handle: params.blogHandle, data: blog});

  return {blog};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Blog() {
  const {blog} = useLoaderData<typeof loader>();
  const {articles} = blog;

  // Retrieve custom Blog Banner Image uploaded in Shopify Admin
  const bannerUrl = (blog as any).bannerImage?.reference?.image?.url || null;

  return (
    <div className="blog">
      {/* Cinematic Blog Hero Banner matching the reference image exactly */}
      <div 
        className="blog-hero-banner"
        style={bannerUrl ? {backgroundImage: `url(${bannerUrl})`} : undefined}
      >
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content">
          <h1 className="blog-hero-title">{blog.title}</h1>
        </div>
      </div>
      <div className="blog-grid-container">
        <h2 className="blog-section-title">From Our Journal</h2>
        <PaginatedResourceSection<ArticleItemFragment>
          connection={articles}
          resourcesClassName="blog-grid"
        >
          {({node: article, index}) => (
            <ArticleItem
              article={article}
              key={article.id}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
          )}
        </PaginatedResourceSection>
      </div>
    </div>
  );
}

function ArticleItem({
  article,
  loading,
}: {
  article: ArticleItemFragment;
  loading?: HTMLImageElement['loading'];
}) {
  const categoryTag = article.tags?.[0] || 'JOURNAL';

  return (
    <div className="blog-article" key={article.id}>
      <Link to={`/blogs/${article.blog.handle}/${article.handle}`}>
        {article.image && (
          <div className="blog-article-image">
            <Image
              alt={article.image.altText || article.title}
              aspectRatio="3/2"
              data={article.image}
              loading={loading}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        )}
        <div className="blog-article-details">
          <span className="blog-article-badge">{categoryTag}</span>
          <h3 className="blog-article-title">{article.title}</h3>
          <span className="blog-article-cta">Read Article</span>
        </div>
      </Link>
    </div>
  );
}

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/blog
const BLOGS_QUERY = `#graphql
  query Blog(
    $language: LanguageCode
    $blogHandle: String!
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(language: $language) {
    blog(handle: $blogHandle) {
      title
      handle
      bannerImage: metafield(namespace: "custom", key: "blog_banner_image") {
        reference {
          ... on MediaImage {
            image {
              url
            }
          }
        }
      }
      seo {
        title
        description
      }
      articles(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor
      ) {
        nodes {
          ...ArticleItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          hasNextPage
          endCursor
          startCursor
        }

      }
    }
  }
  fragment ArticleItem on Article {
    author: authorV2 {
      name
    }
    contentHtml
    handle
    id
    image {
      id
      altText
      url
      width
      height
    }
    publishedAt
    title
    tags
    blog {
      handle
    }
  }
` as const;
