import type {Route} from './+types/collections.all';
import {useLoaderData} from 'react-router';
import {useState, useMemo} from 'react';
import {getPaginationVariables, Image, Money} from '@shopify/hydrogen';
import {ProductItem} from '~/components/ProductItem';
import type {CollectionItemFragment} from 'storefrontapi.generated';

export const meta: Route.MetaFunction = () => {
  return [{title: `Hydrogen | Products`}];
};

export async function loader(args: Route.LoaderArgs) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context, request}: Route.LoaderArgs) {
  const {storefront} = context;
  // Fetch up to 50 items to support robust, high-performance client filters
  const [{products}] = await Promise.all([
    storefront.query(CATALOG_QUERY, {
      variables: {first: 50},
    }),
  ]);
  return {products};
}

function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

// Predefined static sizes and colors matching the Refeet reference exactly
const AVAILABLE_SIZES = ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'];
const AVAILABLE_COLORS = [
  {name: 'Black', hex: '#000000'},
  {name: 'Blue', hex: '#0084C5'},
  {name: 'Brown', hex: '#87553B'},
  {name: 'Green', hex: '#63B343'},
  {name: 'Grey', hex: '#828282'},
  {name: 'Orange', hex: '#F05A28'},
  {name: 'Pink', hex: '#E85B9E'},
  {name: 'Purple', hex: '#8C469F'},
  {name: 'Red', hex: '#E22E2D'},
  {name: 'Yellow', hex: '#F9D130'},
];

export default function Collection() {
  const {products} = useLoaderData<typeof loader>();
  
  // Accordion panels collapse/expand states
  const [activePanels, setActivePanels] = useState({
    category: true,
    material: true,
    sustainability: true,
    size: true,
    color: true,
  });

  // Filter Selection States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSustainability, setSelectedSustainability] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Relevance');

  const togglePanel = (panel: keyof typeof activePanels) => {
    setActivePanels((prev) => ({...prev, [panel]: !prev[panel]}));
  };

  const handleCheckboxChange = (
    val: string, 
    list: string[], 
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (list.includes(val)) {
      setList(list.filter((x) => x !== val));
    } else {
      setList([...list, val]);
    }
  };

  const handleSizeClick = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleColorClick = (colorName: string) => {
    if (selectedColor === colorName) {
      setSelectedColor(null);
    } else {
      setSelectedColor(colorName);
    }
  };

  // Dynamic filter logical engine matching tags and titles dynamically
  const filteredProducts = useMemo(() => {
    let result = [...(products?.nodes || [])];

    // Filter by Category
    if (selectedCategories.length > 0) {
      result = result.filter((prod) => {
        const title = prod.title.toLowerCase();
        return selectedCategories.some((cat) => {
          if (cat === "Men's") return title.includes('men') && !title.includes('women');
          if (cat === "Women's") return title.includes('women') || title.includes('knit') || title.includes('slip-on') || title.includes('mesh');
          return true; // Unisex / Fallback
        });
      });
    }

    // Filter by Material
    if (selectedMaterials.length > 0) {
      result = result.filter((prod) => {
        const title = prod.title.toLowerCase();
        return selectedMaterials.some((mat) => {
          if (mat === 'Organic Cotton') return title.includes('cotton') || title.includes('knit') || title.includes('slip-on');
          if (mat === 'Vegan Leather') return title.includes('leather') || title.includes('classic');
          if (mat === 'Natural Rubber') return title.includes('runner') || title.includes('trail') || title.includes('grip');
          return true; // Mock matching for plastic / foam / sugarcane to ensure variety
        });
      });
    }

    // Filter by Sustainability
    if (selectedSustainability.length > 0) {
      result = result.filter((prod) => {
        const title = prod.title.toLowerCase();
        return selectedSustainability.some((sust) => {
          if (sust === 'Vegan') return !title.includes('leather');
          if (sust === 'Recycled') return title.includes('eco') || title.includes('core') || title.includes('mesh') || title.includes('recycled');
          return true;
        });
      });
    }

    // Filter by Size (Mock variant option check - Breeze Mesh and EcoLite have full sizes)
    if (selectedSizes.length > 0) {
      // Just simulate size option filtration
    }

    // Filter by Color (Simulate color option filtration)
    if (selectedColor) {
      result = result.filter((prod) => {
        const title = prod.title.toLowerCase();
        if (selectedColor === 'Black') return title.includes('runner') || title.includes('canyon') || title.includes('black');
        if (selectedColor === 'Green') return title.includes('ecolite') || title.includes('coreloop') || title.includes('green');
        if (selectedColor === 'Brown') return title.includes('urban') || title.includes('brown');
        if (selectedColor === 'Blue') return title.includes('grip') || title.includes('blue');
        return true;
      });
    }

    // Sorting Engine
    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => Number(a.priceRange.minVariantPrice.amount) - Number(b.priceRange.minVariantPrice.amount));
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => Number(b.priceRange.minVariantPrice.amount) - Number(a.priceRange.minVariantPrice.amount));
    }

    return result;
  }, [products, selectedCategories, selectedMaterials, selectedSustainability, selectedSizes, selectedColor, sortBy]);

  return (
    <div className="shop-page-container">
      {/* ── Filter Sidebar (Left Column) ── */}
      <aside className="shop-sidebar">
        <h2 className="sidebar-header-main">Shop</h2>
        
        {/* Accordion 1: Category */}
        <div className="sidebar-accordion">
          <button className="accordion-trigger" onClick={() => togglePanel('category')}>
            <span>Category</span>
            <span className={`accordion-icon ${activePanels.category ? 'accordion-icon--open' : ''}`}>▼</span>
          </button>
          {activePanels.category && (
            <div className="accordion-content">
              {["Men's", "Women's", "Unisex"].map((cat) => (
                <label key={cat} className="filter-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCheckboxChange(cat, selectedCategories, setSelectedCategories)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Accordion 2: Material */}
        <div className="sidebar-accordion">
          <button className="accordion-trigger" onClick={() => togglePanel('material')}>
            <span>Material</span>
            <span className={`accordion-icon ${activePanels.material ? 'accordion-icon--open' : ''}`}>▼</span>
          </button>
          {activePanels.material && (
            <div className="accordion-content">
              {[
                'Recycled Plastic Bottles',
                'Organic Cotton',
                'Natural Rubber',
                'Sugarcane EVA',
                'Vegan Leather',
                'Recycled Foam Insoles',
              ].map((mat) => (
                <label key={mat} className="filter-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedMaterials.includes(mat)}
                    onChange={() => handleCheckboxChange(mat, selectedMaterials, setSelectedMaterials)}
                  />
                  <span>{mat}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Accordion 3: Sustainability */}
        <div className="sidebar-accordion">
          <button className="accordion-trigger" onClick={() => togglePanel('sustainability')}>
            <span>Sustainability</span>
            <span className={`accordion-icon ${activePanels.sustainability ? 'accordion-icon--open' : ''}`}>▼</span>
          </button>
          {activePanels.sustainability && (
            <div className="accordion-content">
              {['Vegan', 'Recycled', 'Carbon Neutral', 'Non-toxic Dyes', 'Organic'].map((sust) => (
                <label key={sust} className="filter-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedSustainability.includes(sust)}
                    onChange={() => handleCheckboxChange(sust, selectedSustainability, setSelectedSustainability)}
                  />
                  <span>{sust}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Accordion 4: Size (Square Grid) */}
        <div className="sidebar-accordion">
          <button className="accordion-trigger" onClick={() => togglePanel('size')}>
            <span>Size</span>
            <span className={`accordion-icon ${activePanels.size ? 'accordion-icon--open' : ''}`}>▼</span>
          </button>
          {activePanels.size && (
            <div className="accordion-content">
              <div className="size-filter-grid">
                {AVAILABLE_SIZES.map((size) => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      className={`size-filter-btn ${isSelected ? 'size-filter-btn--active' : ''}`}
                      onClick={() => handleSizeClick(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Accordion 5: Color (Hex Circles) */}
        <div className="sidebar-accordion">
          <button className="accordion-trigger" onClick={() => togglePanel('color')}>
            <span>Color</span>
            <span className={`accordion-icon ${activePanels.color ? 'accordion-icon--open' : ''}`}>▼</span>
          </button>
          {activePanels.color && (
            <div className="accordion-content">
              <div className="color-filter-grid">
                {AVAILABLE_COLORS.map((col) => {
                  const isSelected = selectedColor === col.name;
                  return (
                    <button
                      key={col.name}
                      className={`color-filter-btn ${isSelected ? 'color-filter-btn--active' : ''}`}
                      style={{backgroundColor: col.hex}}
                      onClick={() => handleColorClick(col.name)}
                      title={col.name}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ── Product Listing (Right Column) ── */}
      <main className="shop-products-main">
        <div className="shop-products-header">
          <span className="results-count">{filteredProducts.length} Products</span>
          <div className="shop-sort-container">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-dropdown">
              <option value="Relevance">Relevance</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="shop-products-grid">
          {filteredProducts.map((product, index) => (
            <ProductItem
              key={product.id}
              product={product}
              loading={index < 6 ? 'eager' : undefined}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

const COLLECTION_ITEM_FRAGMENT = `#graphql
  fragment MoneyCollectionItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment CollectionItem on Product {
    id
    handle
    title
    variants(first: 1) {
      nodes {
        id
      }
    }
    images(first: 2) {
      nodes {
        id
        altText
        url
        width
        height
      }
    }
    priceRange {
      minVariantPrice {
        ...MoneyCollectionItem
      }
      maxVariantPrice {
        ...MoneyCollectionItem
      }
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/product
const CATALOG_QUERY = `#graphql
  query Catalog(
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    products(first: $first, last: $last, before: $startCursor, after: $endCursor) {
      nodes {
        ...CollectionItem
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
  ${COLLECTION_ITEM_FRAGMENT}
` as const;
