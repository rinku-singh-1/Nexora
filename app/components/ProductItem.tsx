import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import {useState, useEffect} from 'react';
import type {
  ProductItemFragment,
  CollectionItemFragment,
  RecommendedProductFragment,
} from 'storefrontapi.generated';
import {useVariantUrl} from '~/lib/variants';
import {AddToCartButton} from '~/components/AddToCartButton';

export function ProductItem({
  product,
  loading,
}: {
  product:
    | CollectionItemFragment
    | ProductItemFragment
    | RecommendedProductFragment;
  loading?: 'eager' | 'lazy';
}) {
  const variantUrl = useVariantUrl(product.handle);
  
  // Get first two images for the dynamic hover transition
  const images = (product as any).images?.nodes || [];
  const primaryImage = images[0] || product.featuredImage;
  const hoverImage = images[1];

  // First available variant ID for quick add to cart
  const variantId = (product as any).variants?.nodes?.[0]?.id || null;

  // Wishlist state persisted in localStorage
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsWishlisted(wishlist.includes(product.id));
  }, [product.id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    if (wishlist.includes(product.id)) {
      wishlist = wishlist.filter((id: string) => id !== product.id);
      setIsWishlisted(false);
    } else {
      wishlist.push(product.id);
      setIsWishlisted(true);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    // Trigger custom event so header/wishlist pages can dynamically sync
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  return (
    <Link
      className="product-item"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
    >
      <div className="product-item-image-wrapper">
        {/* Floating Heart Wishlist Button */}
        <button
          className={`product-wishlist-btn ${isWishlisted ? 'product-wishlist-btn--active' : ''}`}
          onClick={toggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill={isWishlisted ? '#FF385C' : 'transparent'} stroke={isWishlisted ? '#FF385C' : '#121212'} strokeWidth="2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>

        {primaryImage && (
          <Image
            className="product-image--primary"
            alt={primaryImage.altText || product.title}
            aspectRatio="1/1"
            data={primaryImage}
            loading={loading}
            sizes="(min-width: 45em) 400px, 100vw"
          />
        )}
        {hoverImage && (
          <Image
            className="product-image--hover"
            alt={hoverImage.altText || product.title}
            aspectRatio="1/1"
            data={hoverImage}
            loading="lazy"
            sizes="(min-width: 45em) 400px, 100vw"
          />
        )}

        {/* Quick Add Pill Button (shown on hover) */}
        {variantId && (
          <div 
            className="product-quick-add-container"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <AddToCartButton
              lines={[{merchandiseId: variantId, quantity: 1}]}
              disabled={false}
            >
              <span>Quick Add to Cart &nbsp;+</span>
            </AddToCartButton>
          </div>
        )}
      </div>
      <h4>{product.title}</h4>
      <small>
        <Money data={product.priceRange.minVariantPrice} />
      </small>
    </Link>
  );
}


