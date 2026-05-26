import {Suspense, useEffect, useState} from 'react';
import {Await, NavLink, useAsyncValue} from 'react-router';
import {
  type CartViewPayload,
  useAnalytics,
  useOptimisticCart,
} from '@shopify/hydrogen';
import type {HeaderQuery, CartApiQueryFragment} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';
import logoWhite from '~/assets/images/common/logo_white.png';
import logoBlack from '~/assets/images/common/logo_black.png';

interface HeaderProps {
  header: HeaderQuery;
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

type Viewport = 'desktop' | 'mobile';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu} = header;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoSrc = scrolled ? logoBlack : logoWhite;

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      {/* ── Desktop layout ── */}
      <div className="header-desktop">
        {/* Left nav */}
        <nav className="header-nav header-nav--left" role="navigation">
          <NavLink className="header-nav-link" prefetch="intent" to="/collections/all">
            Shop
          </NavLink>
          <NavLink className="header-nav-link" prefetch="intent" to="/pages/about">
            About
          </NavLink>
          <NavLink className="header-nav-link" prefetch="intent" to="/blogs/journal">
            Journal
          </NavLink>
        </nav>

        {/* Centered logo */}
        <NavLink className="header-logo" prefetch="intent" to="/" end>
          <img
            src={logoSrc}
            alt={shop.name}
            className="header-logo-img"
          />
        </NavLink>

        {/* Right nav */}
        <nav className="header-nav header-nav--right" role="navigation">
          <NavLink className="header-nav-link" prefetch="intent" to="/account">
            <Suspense fallback="Account">
              <Await resolve={isLoggedIn} errorElement="Account">
                {(loggedIn) => (loggedIn ? 'Account' : 'Account')}
              </Await>
            </Suspense>
          </NavLink>
          <NavLink className="header-nav-link" prefetch="intent" to="/wishlist">
            Wishlist
          </NavLink>
          <CartToggle cart={cart} />
        </nav>
      </div>

      {/* ── Mobile / Tablet layout ── */}
      <div className="header-mobile">
        {/* Cart icon — left */}
        <div className="header-mobile-left">
          <CartToggle cart={cart} isMobile />
        </div>

        {/* Logo — center */}
        <NavLink className="header-logo header-mobile-logo" prefetch="intent" to="/" end>
          <img
            src={logoSrc}
            alt={shop.name}
            className="header-logo-img"
          />
        </NavLink>

        {/* Hamburger — right */}
        <div className="header-mobile-right">
          <HeaderMenuMobileToggle />
        </div>
      </div>
    </header>
  );
}

export function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const className = `header-menu-${viewport}`;
  const {close} = useAside();

  return (
    <nav className={className} role="navigation">
      {viewport === 'mobile' && (
        <NavLink
          end
          onClick={close}
          prefetch="intent"
          className="header-menu-item"
          to="/"
        >
          Home
        </NavLink>
      )}
      {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
        if (!item.url) return null;

        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        return (
          <NavLink
            className="header-menu-item"
            end
            key={item.id}
            onClick={close}
            prefetch="intent"
            to={url}
          >
            {item.title}
          </NavLink>
        );
      })}
    </nav>
  );
}

function HeaderMenuMobileToggle() {
  const {open} = useAside();
  return (
    <button
      className="header-menu-mobile-toggle reset"
      onClick={() => open('mobile')}
      aria-label="Open menu"
    >
      <svg
        className="header-hamburger-icon"
        width="22"
        height="16"
        viewBox="0 0 22 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="22" height="2" rx="1" fill="currentColor" />
        <rect y="7" width="22" height="2" rx="1" fill="currentColor" />
        <rect y="14" width="22" height="2" rx="1" fill="currentColor" />
      </svg>
    </button>
  );
}

function CartBadge({count, isMobile}: {count: number; isMobile?: boolean}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <a
      className={`header-cart-link${isMobile ? ' header-cart-link--mobile' : ' header-nav-link'}`}
      href="/cart"
      aria-label={`Cart (${count} items)`}
      onClick={(e) => {
        e.preventDefault();
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        } as CartViewPayload);
      }}
    >
      {/* Cart icon */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="3"
          y1="6"
          x2="21"
          y2="6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16 10a4 4 0 01-8 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {count > 0 && (
        <span className="header-cart-badge" aria-label={`${count} items`}>
          {count}
        </span>
      )}
    </a>
  );
}

function CartToggle({
  cart,
  isMobile,
}: Pick<HeaderProps, 'cart'> & {isMobile?: boolean}) {
  return (
    <Suspense fallback={<CartBadge count={0} isMobile={isMobile} />}>
      <Await resolve={cart}>
        <CartBanner isMobile={isMobile} />
      </Await>
    </Suspense>
  );
}

function CartBanner({isMobile}: {isMobile?: boolean}) {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} isMobile={isMobile} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/199655587896',
  items: [
    {
      id: 'gid://shopify/MenuItem/461609500728',
      resourceId: null,
      tags: [],
      title: 'Collections',
      type: 'HTTP',
      url: '/collections',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609533496',
      resourceId: null,
      tags: [],
      title: 'Blog',
      type: 'HTTP',
      url: '/blogs/journal',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609566264',
      resourceId: null,
      tags: [],
      title: 'Policies',
      type: 'HTTP',
      url: '/policies',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609599032',
      resourceId: 'gid://shopify/Page/92591030328',
      tags: [],
      title: 'About',
      type: 'PAGE',
      url: '/pages/about',
      items: [],
    },
  ],
};
