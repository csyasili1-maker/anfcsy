# Andhra's Native Flavours

## 1. Project Description
A premium landing homepage and online ordering platform for "Andhra's Native Flavours" — an authentic Andhra-style pickle brand based in Hyderabad. The website showcases handmade, traditional pickle products with a modern, sleek design inspired by premium Indian heritage brands. Features include a splash entry screen, full ordering flow with categorized product sections, upgraded product cards with image carousels and dynamic weight-based pricing, cart management, and WhatsApp ordering.

## 2. Page Structure
- `/` - Splash/Entry Screen (static, full-screen, click to enter)
- `/home` - Homepage (existing landing page, unchanged)
- `/order` - Main Ordering Page (5 category sections: Veg, Non-Veg, Veg Combos, Non-Veg Combos, Veg & Non-Veg Combinations)
- `*` - 404 Not Found

## 3. Core Features
- [x] Splash entry screen — static, no scroll, no animation, click anywhere to enter
- [x] Ordering page with 5 vertical category sections in exact order
- [x] Upgraded product cards — image carousel (2 images), quantity selector (250g/500g/1kg), dynamic pricing
- [x] Add to Cart functionality with cart drawer
- [x] Existing homepage preserved exactly as-is
- [x] WhatsApp direct ordering integration
- [x] Mobile-responsive layout
- [x] SEO-friendly structure

## 4. Data Model Design
No database required. Static content with mock data for products, deals, testimonials, and ordering products.

### Ordering Product Structure
| Field | Type | Description |
|-------|------|-------------|
| id | number | Product identifier |
| name | string | Product name |
| category | string | One of 5 ordering categories |
| description | string | Product description |
| images | string[] | Exactly 2 product images |
| prices | object | {250g: number, 500g: number, 1kg: number} |
| badge | string | Optional badge text |
| rating | number | Star rating |
| reviews | number | Review count |
| spiceLevel | number | 1-5 spice level |
| ingredients | string[] | Ingredient list |

### Cart Item Structure
| Field | Type | Description |
|-------|------|-------------|
| productId | number | Reference to product |
| name | string | Product name |
| image | string | Primary image |
| quantity | string | Selected weight (250g/500g/1kg) |
| price | number | Price for selected weight |
| count | number | Number of units added |

## 5. Backend / Third-party Integration Plan
- No Supabase, Shopify, or Stripe integration needed
- WhatsApp direct links for ordering
- Cart state managed via React Context + localStorage

## 6. Development Phase Plan

### Phase 1: Core Infrastructure
- Goal: Set up cart context, ordering mock data, and project structure
- Deliverable: CartContext, orderingProducts.ts mock data

### Phase 2: Splash Screen
- Goal: Create static full-screen splash entry page
- Deliverable: Splash page at `/` with logo, click-to-enter

### Phase 3: Ordering Page & Product Cards
- Goal: Build ordering page with 5 category sections and upgraded product cards
- Deliverable: Order page, ProductCard component with carousel + dynamic pricing, CategorySection

### Phase 4: Cart & Routing
- Goal: Integrate cart drawer, finalize routing, and test
- Deliverable: CartDrawer, routing config, full build verification