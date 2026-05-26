import {Await, useLoaderData, Link} from 'react-router';
import type {Route} from './+types/_index';
import {Suspense, useState, useEffect, useRef} from 'react';
import {Image} from '@shopify/hydrogen';
import type {
  FeaturedCollectionFragment,
  RecommendedProductsQuery,
} from 'storefrontapi.generated';
import {ProductItem} from '~/components/ProductItem';
import {MockShopNotice} from '~/components/MockShopNotice';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Hydrogen | Home'}];
};

export async function loader(args: Route.LoaderArgs) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context}: Route.LoaderArgs) {
  const [{collections}, sliderData] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
    context.storefront.query(HOMEPAGE_HERO_SLIDER_QUERY).catch(() => null),
  ]);

  const rawSlides = sliderData?.shop?.heroSlider?.references?.nodes || [];
  const heroSlides = rawSlides.map((slide: any) => ({
    id: slide.id,
    title: slide.title?.value || '',
    subtitle: slide.subtitle?.value || '',
    buttonText: slide.buttonText?.value || 'Shop Now',
    buttonLink: slide.buttonLink?.value || '/collections/all',
    imageUrl: slide.image?.reference?.image?.url || '',
  })).filter((slide: any) => slide.imageUrl);

  return {
    isShopLinked: Boolean(context.env.PUBLIC_STORE_DOMAIN),
    featuredCollection: collections.nodes[0],
    heroSlides,
  };
}

function loadDeferredData({context}: Route.LoaderArgs) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  return {
    recommendedProducts,
  };
}

// Fallback high-quality design mock slides if Shopify Admin Metaobjects are empty
const FALLBACK_SLIDES = [
  {
    id: 'slide-1',
    title: 'Recycled Kicks.\nRegenerative Future.',
    subtitle: 'Walk lighter in shoes made from reclaimed materials.',
    buttonText: 'Shop Now',
    buttonLink: '/collections/all',
    imageUrl: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 'slide-2',
    title: 'Step Eco-Forward.\nZero Waste Design.',
    subtitle: 'Engineered for comfort, crafted for the planet.',
    buttonText: 'Explore More',
    buttonLink: '/collections/all',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 'slide-3',
    title: 'Minimalist Form.\nMaximal Support.',
    subtitle: 'Pure design aesthetics with state-of-the-art footbed cushioning.',
    buttonText: 'View Collection',
    buttonLink: '/collections/all',
    imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2000&auto=format&fit=crop',
  },
];

export default function Homepage() {
  const data = useLoaderData<typeof loader>();
  const slides = data.heroSlides && data.heroSlides.length > 0 ? data.heroSlides : FALLBACK_SLIDES;

  return (
    <div className="home">
      {data.isShopLinked ? null : <MockShopNotice />}
      <HeroCarousel slides={slides} />
      <RecommendedProducts products={data.recommendedProducts} />
    </div>
  );
}

function HeroCarousel({slides}: {slides: any[]}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<any>(null);
  const startTime = useRef<number | null>(null);
  const duration = 8000; // 8 seconds per slide

  useEffect(() => {
    // Animation tick using requestAnimationFrame for butter-smooth timing
    let animationFrameId: number;

    const tick = (timestamp: number) => {
      if (!startTime.current) {
        startTime.current = timestamp;
      }
      const elapsed = timestamp - startTime.current;
      const currentProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(currentProgress);

      if (elapsed >= duration) {
        // Advance to next slide and reset
        setActiveIndex((prev) => (prev + 1) % slides.length);
        startTime.current = timestamp;
        setProgress(0);
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeIndex, slides.length]);

  const handleIndicatorClick = (index: number) => {
    setActiveIndex(index);
    startTime.current = null;
    setProgress(0);
  };

  return (
    <div className="hero-carousel">
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id || index}
            className={`hero-slide ${isActive ? 'hero-slide--active' : ''}`}
            style={{backgroundImage: `url(${slide.imageUrl})`}}
          >
            {/* Dark overlay for optimal text contrast and premium cinematic feel */}
            <div className="hero-slide-overlay" />
            
            <div className="hero-slide-content">
              <h1 className="hero-slide-title">
                {slide.title.split('\n').map((line: string, i: number) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </h1>
              <p className="hero-slide-subtitle">{slide.subtitle}</p>
              <Link to={slide.buttonLink} className="hero-slide-btn">
                {slide.buttonText}
              </Link>
            </div>
          </div>
        );
      })}

      {/* Circle indicator controls */}
      <div className="hero-carousel-indicators">
        {slides.map((_, index) => {
          const isActive = index === activeIndex;
          const strokeDashoffset = isActive ? 100.53 - (progress / 100) * 100.53 : 100.53;
          return (
            <button
              key={index}
              className={`hero-indicator-btn ${isActive ? 'hero-indicator-btn--active' : ''}`}
              onClick={() => handleIndicatorClick(index)}
              aria-label={`Go to slide ${index + 1}`}
            >
              <span className="hero-indicator-number">{index + 1}</span>
              <svg className="hero-indicator-ring" width="36" height="36">
                <circle
                  className="hero-indicator-ring-bg"
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="1.5"
                  fill="transparent"
                  r="16"
                  cx="18"
                  cy="18"
                />
                <circle
                  className="hero-indicator-ring-fill"
                  stroke="white"
                  strokeWidth="1.5"
                  fill="transparent"
                  r="16"
                  cx="18"
                  cy="18"
                  strokeDasharray="100.53"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RecommendedProducts({
  products,
}: {
  products: Promise<RecommendedProductsQuery | null>;
}) {
  return (
    <section
      className="recommended-products"
      aria-labelledby="recommended-products"
    >
      <div className="recommended-products-container">
        <h2 id="recommended-products" className="section-title">Recommended Products</h2>
        <Suspense fallback={<div className="loading-state">Loading...</div>}>
          <Await resolve={products}>
            {(response) => (
              <div className="recommended-products-grid">
                {response
                  ? response.products.nodes.map((product) => (
                      <ProductItem key={product.id} product={product} />
                    ))
                  : null}
              </div>
            )}
          </Await>
        </Suspense>
      </div>
    </section>
  );
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
` as const;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 1) {
      nodes {
        id
      }
    }
    images(first: 2) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;

const HOMEPAGE_HERO_SLIDER_QUERY = `#graphql
  query GetHeroSlider {
    shop {
      heroSlider: metafield(namespace: "custom", key: "homepage_slider") {
        references(first: 5) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") { value }
              subtitle: field(key: "subtitle") { value }
              buttonText: field(key: "button_text") { value }
              buttonLink: field(key: "button_link") { value }
              image: field(key: "image") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
` as const;

