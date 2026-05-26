# Shopify Ecommerce Admin Setup Documentation

This document explains which pages, components, Shopify Admin settings, metafields, and metaobjects are usually needed for a professional Shopify ecommerce website.

Official Shopify references:

- Shopify Metaobjects: https://help.shopify.com/en/manual/custom-data/metaobjects
- Shopify Navigation and Menus: https://help.shopify.com/en/manual/online-store/menus-and-links/understanding-navigation
- Shopify Collections: https://help.shopify.com/en/manual/products/collections
- Shopify metafield data types: https://shopify.dev/docs/apps/build/custom-data/metafields/list-of-data-types
- Shopify custom data overview: https://shopify.dev/docs/apps/build/metafields

## 1. Main Ecommerce Pages

| Page | Purpose | Shopify Admin Setup |
|---|---|---|
| Home page | Main landing page, banners, featured collections, offers | Theme/custom frontend |
| Collection listing page | Shows all collections/categories | Products > Collections |
| Collection detail page | Shows products inside one collection | Products > Collections |
| Product detail page | Product images, price, variants, description, add to cart | Products |
| Search page | Search products/content | Theme/frontend |
| Cart page/drawer | Cart items, quantity, price, checkout button | Shopify cart API / theme |
| Checkout | Payment, shipping, customer details | Shopify Checkout |
| Account login | Customer login | Shopify customer accounts |
| Account register | New customer signup | Shopify customer accounts |
| Account orders | Customer order history | Shopify customer accounts |
| Account profile | Customer details, addresses | Shopify customer accounts |
| Wishlist page | Saved products | Usually app/custom feature |
| Compare page | Product comparison | Usually custom feature |
| About us | Brand story | Online Store > Pages |
| Contact us | Contact form, address, support info | Online Store > Pages |
| FAQ | Common questions | Page or Metaobjects |
| Shipping policy | Shipping details | Settings > Policies |
| Return/refund policy | Return rules | Settings > Policies |
| Privacy policy | Legal/privacy | Settings > Policies |
| Terms of service | Legal terms | Settings > Policies |
| Blog listing | Articles/news/guides | Content > Blog posts |
| Blog detail | Single article | Content > Blog posts |
| 404 page | Not found page | Theme/frontend |
| Store locator | Store locations | Metaobjects or app |
| Size guide | Size chart details | Metaobjects/metafields |
| Gift card page | Gift cards | Products > Gift cards |

## 2. Common Ecommerce Components

### Global Components

| Component | Where Used |
|---|---|
| Header | All pages |
| Logo | Header/footer |
| Main navigation menu | Header |
| Mega menu | Header |
| Search bar | Header/search page |
| Cart icon / cart drawer | Header/global |
| Account icon | Header |
| Announcement bar | Top of site |
| Footer | All pages |
| Newsletter signup | Footer/home |
| Social media links | Footer/product/blog |
| Breadcrumbs | Collection/product/blog pages |
| Currency/language selector | Global, if multi-market |
| Recently viewed products | Product/collection/cart |
| Cookie consent banner | Global |

### Home Page Components

| Component | Purpose |
|---|---|
| Hero banner | Main promotion |
| Featured collections | Category navigation |
| Featured products | Highlight products |
| Best sellers | Popular products |
| New arrivals | Recently added products |
| Promotional banner | Sale/offer |
| Brand story section | Trust building |
| Testimonials/reviews | Social proof |
| Blog/article highlights | Content marketing |
| Instagram/social feed | Brand engagement |
| Newsletter block | Email capture |

### Collection Page Components

| Component | Purpose |
|---|---|
| Collection hero | Title, image, description |
| Product grid | Product listing |
| Filters | Size, color, price, brand, availability |
| Sort dropdown | Price, newest, best selling |
| Pagination/load more | Product browsing |
| Collection SEO text | Extra content |
| Sub-collection links | Category hierarchy |

### Product Page Components

| Component | Purpose |
|---|---|
| Product image gallery | Product media |
| Product title | Name |
| Price / compare-at price | Pricing |
| Variant selector | Size, color, style |
| Quantity selector | Quantity |
| Add to cart button | Purchase |
| Buy now button | Fast checkout |
| Stock/availability message | Inventory trust |
| Product description | Main content |
| Product specifications | Structured details |
| Size guide | Sizing help |
| Shipping/returns info | Purchase confidence |
| Product reviews | Social proof |
| Related products | Cross-sell |
| Recently viewed | Discovery |
| Product badges | Sale, new, bestseller |
| Trust badges | Secure checkout, warranty |
| FAQ accordion | Product-specific questions |

### Cart Components

| Component | Purpose |
|---|---|
| Cart item list | Products in cart |
| Quantity controls | Update quantity |
| Remove item | Remove product |
| Discount code input | Promo codes |
| Cart notes | Optional order note |
| Shipping estimate | Optional |
| Recommended products | Upsell |
| Subtotal/tax/shipping info | Price clarity |
| Checkout button | Go to checkout |

## 3. Shopify Admin Setup Checklist

Go to Shopify Admin > Settings and configure:

| Area | What to Add |
|---|---|
| Store details | Store name, email, phone, address |
| Billing | Plan/payment |
| Users and permissions | Staff accounts |
| Markets | Countries/regions |
| Languages | Store languages |
| Domains | Custom domain |
| Brand | Logo, colors, slogan |
| Notifications | Email templates |
| Customer accounts | Classic/new customer accounts |
| Checkout | Checkout behavior |
| Taxes and duties | Tax setup |
| Shipping and delivery | Shipping zones/rates |
| Payments | Payment gateways |
| Policies | Refund, privacy, terms, shipping |

## 4. Products Setup

Go to Products > Add product.

| Field | Example |
|---|---|
| Title | Classic Cotton T-Shirt |
| Description | Product details |
| Media | Images/videos/3D models |
| Category | Apparel & Accessories |
| Product type | T-Shirt |
| Vendor | Brand name |
| Collections | Men, T-Shirts, New Arrivals |
| Tags | cotton, summer, black |
| Price | 999 |
| Compare-at price | 1299 |
| Cost per item | Internal cost |
| SKU | TSHIRT-BLK-M |
| Barcode | Optional |
| Inventory tracking | Enable |
| Shipping weight | Required for shipping |
| Variants | Size, color |
| SEO title/description | For Google |

## 5. Collections Setup

Go to Products > Collections.

Create collections like:

| Collection | Type |
|---|---|
| New Arrivals | Automated |
| Best Sellers | Automated/manual |
| Sale | Automated |
| Men | Manual/automated |
| Women | Manual/automated |
| Accessories | Manual/automated |
| Featured Products | Manual |
| Gift Cards | Manual |
| Seasonal Collection | Manual/automated |

Example automated collection rules:

| Collection | Rule |
|---|---|
| Sale | Compare-at price is greater than price |
| New Arrivals | Product tag equals `new` |
| Best Sellers | Manually selected or app-powered |
| Men | Product tag equals `men` |

## 6. Navigation / Menus

Go to Content > Menus.

Shopify stores usually have a main menu and footer menu by default.

### Main Menu Example

| Menu Item | Link |
|---|---|
| Home | Home page |
| Shop | All collections |
| New Arrivals | Collection |
| Best Sellers | Collection |
| Sale | Collection |
| About | Page |
| Contact | Page |

### Mega Menu Example

| Column | Links |
|---|---|
| Categories | Men, Women, Accessories |
| Featured | New Arrivals, Best Sellers, Sale |
| Help | Size Guide, Shipping, Returns |

### Footer Menu Example

| Section | Links |
|---|---|
| Customer Care | Contact, FAQ, Shipping, Returns |
| Company | About, Blog, Careers |
| Legal | Privacy Policy, Terms, Refund Policy |
| Social | Instagram, Facebook, YouTube |

## 7. Pages to Create in Shopify Admin

Go to Online Store > Pages.

Create:

| Page | Content |
|---|---|
| About Us | Brand story |
| Contact Us | Form, email, phone, address |
| FAQ | Questions and answers |
| Size Guide | Size chart |
| Shipping Policy | Shipping rules |
| Return Policy | Returns/exchange |
| Privacy Policy | Legal |
| Terms of Service | Legal |
| Store Locator | Store locations |
| Warranty | Warranty rules |
| Care Instructions | Product care |

Policies can also be managed from Settings > Policies.

## 8. Metafields vs Metaobjects

### Use Metafields When

Use metafields when you need extra fields attached to an existing Shopify object.

| Object | Metafield Example |
|---|---|
| Product | Material, care instructions, warranty |
| Product variant | Color hex code, custom SKU info |
| Collection | Banner subtitle, SEO text |
| Page | Extra hero image |
| Customer | Loyalty ID, birthday |
| Order | Delivery notes |
| Blog article | Author, reading time |

### Use Metaobjects When

Use metaobjects when you need reusable structured content.

| Metaobject | Purpose |
|---|---|
| FAQ item | Reusable question/answer |
| Size chart | Reusable size table |
| Ingredient | Product ingredient data |
| Material | Cotton, leather, steel, etc. |
| Brand | Brand profile |
| Store location | Physical store data |
| Testimonial | Customer quote |
| Product badge | New, Sale, Bestseller |
| Care guide | Washing/usage instructions |
| Warranty plan | Warranty content |
| Lookbook item | Editorial product content |
| Influencer/creator | Profile content |
| Homepage banner | CMS-managed hero content |

## 9. Recommended Metafields for Ecommerce

Create these from Settings > Custom data or Settings > Metafields and metaobjects.

### Product Metafields

| Name | Namespace/key | Type |
|---|---|---|
| Short description | `custom.short_description` | Single line text / rich text |
| Product subtitle | `custom.subtitle` | Single line text |
| Material | `custom.material` | Single line text or metaobject reference |
| Care instructions | `custom.care_instructions` | Rich text |
| Warranty | `custom.warranty` | Rich text or metaobject reference |
| Size chart | `custom.size_chart` | Metaobject reference |
| Product FAQ | `custom.product_faqs` | List of metaobject references |
| Ingredients | `custom.ingredients` | List of metaobject references |
| Product badges | `custom.badges` | List of metaobject references |
| Related products | `custom.related_products` | List of product references |
| Cross-sell products | `custom.cross_sell_products` | List of product references |
| Download/manual | `custom.manual_file` | File reference |
| Video URL | `custom.video_url` | URL |
| Color swatch image | `custom.swatch_image` | File reference |
| SEO extra content | `custom.seo_content` | Rich text |

### Variant Metafields

| Name | Namespace/key | Type |
|---|---|---|
| Color hex | `custom.color_hex` | Color |
| Swatch image | `custom.swatch_image` | File reference |
| Variant subtitle | `custom.variant_subtitle` | Single line text |
| Estimated restock date | `custom.restock_date` | Date |

### Collection Metafields

| Name | Namespace/key | Type |
|---|---|---|
| Hero subtitle | `custom.hero_subtitle` | Single line text |
| Hero image mobile | `custom.mobile_hero_image` | File reference |
| SEO bottom content | `custom.seo_content` | Rich text |
| Featured subcollections | `custom.subcollections` | List of collection references |
| Collection FAQ | `custom.faqs` | List of metaobject references |

### Page Metafields

| Name | Namespace/key | Type |
|---|---|---|
| Hero image | `custom.hero_image` | File reference |
| Hero subtitle | `custom.hero_subtitle` | Single line text |
| Related FAQs | `custom.faqs` | List of metaobject references |

## 10. Recommended Metaobjects

Create from Settings > Custom data > Metaobjects or Settings > Metafields and metaobjects > Metaobjects.

### Metaobject: FAQ

| Field | Type |
|---|---|
| Question | Single line text |
| Answer | Rich text |
| Category | Single line text |
| Sort order | Number |
| Visible | Boolean |

Use on:

| Use Case | Connection |
|---|---|
| FAQ page | List all FAQ metaobjects |
| Product page | Product metafield: list of FAQ references |
| Collection page | Collection metafield: list of FAQ references |

### Metaobject: Size Chart

| Field | Type |
|---|---|
| Title | Single line text |
| Category | Single line text |
| Chart image | File |
| Chart table | Rich text or JSON |
| Measurement notes | Rich text |

Use on: Product metafield > Size chart > Metaobject reference.

### Metaobject: Product Badge

| Field | Type |
|---|---|
| Label | Single line text |
| Color | Color |
| Icon | File |
| Priority | Number |

Examples: New, Sale, Bestseller, Limited Edition, Organic.

Use on: Product metafield > Product badges > List of metaobject references.

### Metaobject: Store Location

| Field | Type |
|---|---|
| Store name | Single line text |
| Address | Multi-line text |
| City | Single line text |
| Phone | Single line text |
| Email | Email |
| Map link | URL |
| Opening hours | Rich text |
| Store image | File |

Use on: Store Locator page.

### Metaobject: Testimonial

| Field | Type |
|---|---|
| Customer name | Single line text |
| Quote | Rich text |
| Rating | Number |
| Image | File |
| Product | Product reference |

Use on: Home page and product page.

### Metaobject: Care Guide

| Field | Type |
|---|---|
| Title | Single line text |
| Instructions | Rich text |
| Icon | File |
| Related category | Single line text |

Use on: Product metafield > Care guide reference.

### Metaobject: Brand

| Field | Type |
|---|---|
| Brand name | Single line text |
| Logo | File |
| Description | Rich text |
| Website | URL |
| Country | Single line text |

Use on product vendor/brand pages or product detail pages.

## 11. What Should Be Metaobject vs Metafield?

| Requirement | Best Choice |
|---|---|
| One extra value on one product | Metafield |
| Same structured content reused many times | Metaobject |
| Product-specific FAQ | Product metafield referencing FAQ metaobjects |
| Global FAQ page | FAQ metaobjects |
| Size chart reused across many products | Size chart metaobject |
| Material name only | Product metafield |
| Full material profile with image/details | Material metaobject |
| Product badges | Badge metaobjects referenced by product metafields |
| Related products | Product metafield with product references |
| Collection hero subtitle | Collection metafield |
| Store locations | Store location metaobjects |
| Testimonials | Testimonial metaobjects |

## 12. Step-by-Step Shopify Admin Setup

### Step 1: Configure Store Settings

Go to Settings.

Complete:

1. Store details
2. Payments
3. Checkout
4. Shipping and delivery
5. Taxes and duties
6. Markets
7. Customer accounts
8. Notifications
9. Policies
10. Domains

### Step 2: Create Products

Go to Products > Add product.

For each product:

1. Add title
2. Add description
3. Upload images/videos
4. Add category/product type/vendor
5. Add price and compare-at price
6. Add inventory/SKU
7. Add shipping weight
8. Add variants
9. Assign collections
10. Add SEO title and description

### Step 3: Create Collections

Go to Products > Collections.

Create:

1. New Arrivals
2. Best Sellers
3. Sale
4. Category collections
5. Featured collections
6. Seasonal collections

### Step 4: Create Pages

Go to Online Store > Pages.

Create:

1. About Us
2. Contact Us
3. FAQ
4. Size Guide
5. Shipping Policy
6. Return Policy
7. Privacy Policy
8. Terms of Service
9. Store Locator
10. Warranty

### Step 5: Create Menus

Go to Content > Menus.

Update:

1. Main menu
2. Footer menu
3. Optional mega menu structure

Shopify menus can link to products, collections, pages, blogs, customer account pages, and external URLs.

### Step 6: Create Metaobjects

Go to Settings > Custom data > Metaobjects.

Create definitions:

1. FAQ
2. Size Chart
3. Product Badge
4. Store Location
5. Testimonial
6. Care Guide
7. Brand
8. Material
9. Warranty Plan
10. Homepage Banner, if the homepage should be CMS-managed

Then create entries for each definition.

### Step 7: Create Metafields

Go to Settings > Custom data.

Create metafield definitions for:

1. Products
2. Variants
3. Collections
4. Pages
5. Customers, if needed
6. Orders, if needed

Important product metafields:

1. `custom.short_description`
2. `custom.material`
3. `custom.care_instructions`
4. `custom.size_chart`
5. `custom.product_faqs`
6. `custom.badges`
7. `custom.related_products`
8. `custom.cross_sell_products`

### Step 8: Connect Metaobjects to Products

Example: Add size chart to product.

1. Go to Settings > Custom data.
2. Open Products.
3. Add definition: Size chart.
4. Select type: Metaobject reference.
5. Choose Size Chart.
6. Save.
7. Go to Products.
8. Open a product.
9. Scroll to metafields.
10. Select the correct size chart entry.
11. Save.

### Step 9: Connect FAQs to Products

1. Create FAQ metaobject definition.
2. Add FAQ entries.
3. Create product metafield Product FAQs.
4. Type: List of metaobject references.
5. Reference: FAQ.
6. Open product.
7. Select related FAQ entries.
8. Save.

### Step 10: Theme / Hydrogen Frontend Work

Your frontend developer needs to display:

| Shopify Data | Frontend Component |
|---|---|
| Products | Product card, PDP |
| Collections | Collection grid/page |
| Product metafields | PDP custom sections |
| Collection metafields | Collection hero/SEO content |
| Metaobjects | FAQ, size chart, testimonials, store locator |
| Menus | Header/footer/mega menu |
| Pages | Static content pages |
| Blogs | Blog listing/detail |

For Hydrogen, the developer must query this data using the Shopify Storefront API.

## 13. Final Recommended Store Structure

| Area | Must Have |
|---|---|
| Products | Title, media, variants, price, inventory, SEO |
| Collections | Category, sale, new arrivals, best sellers |
| Pages | About, Contact, FAQ, Shipping, Returns, Privacy, Terms |
| Menus | Main menu, footer menu |
| Metaobjects | FAQ, Size Chart, Badge, Testimonial, Store Location |
| Metafields | Product specs, care, size chart, FAQs, related products |
| Components | Header, footer, product card, filters, cart, search, PDP sections |
| Admin | Payments, shipping, taxes, checkout, policies, markets |
| SEO | Product SEO, collection SEO, structured content |
| Trust | Reviews, badges, policies, contact info |

## Summary

Use Shopify's normal products, collections, pages, menus, checkout, and policies for standard ecommerce data.

Use metafields for extra data attached to products, variants, collections, pages, customers, or orders.

Use metaobjects for reusable structured content like FAQs, size charts, badges, testimonials, materials, store locations, warranty plans, and brand profiles.
