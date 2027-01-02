
# Northern Fishers

A modern e-commerce website built for Northern Fishers, a Canadian ice-fishing equipment business. The platform showcases its ice fishing tip-up flag product through an immersive visual experience, with a product catalogue, shopping interactions, and an e-commerce foundation built with Next.js.

**Live Website:** https://northernfisher.com

---

## What it does

Northern Fishers is a product-focused e-commerce website designed to present specialised ice-fishing equipment to customers.

The website combines a visual product presentation with an interactive shopping experience. Its homepage introduces the product, highlights its key characteristics, displays a dynamic image gallery, and provides a dedicated product section where customers can select quantities and add products to their cart.

The platform includes:

- **Product showcase:** Displays product images, descriptions, and prices dynamically from the database.
- **Interactive hero section:** Introduces the product with animated content and a direct shopping call to action.
- **Dynamic image carousel:** Loads gallery images from the database and lets visitors navigate between them using animated transitions.
- **Shopping interactions:** Includes product quantity selection and add-to-cart functionality.
- **Product data management:** Uses Prisma and PostgreSQL to structure product, order, and order-item data.
- **Order infrastructure:** Includes data models for customer details, shipping addresses, order totals, payment sessions, and order statuses.
- **Search engine optimisation:** Includes metadata, canonical URLs, Open Graph information, Twitter cards, and structured product data.
- **Responsive presentation:** Uses responsive layouts and optimised image components to support different screen sizes.

---

## Problem it solves

Specialised outdoor equipment needs a website that communicates product value quickly and makes the buying experience straightforward.

For an ice-fishing product, customers need to understand its purpose and practical benefits before making a purchase. A generic product listing would not communicate the product's design and intended use as effectively.

Northern Fishers addresses this through a product-first digital experience:

- Presents the product through large, immersive imagery.
- Highlights important product characteristics, including freeze-proof construction, sensitive strike detection, ease of operation, and compact storage.
- Makes the product and its pricing easy to discover.
- Provides a straightforward path from the homepage to the product purchase section.
- Establishes a structured foundation for managing products and customer orders.

The result is a dedicated online storefront built around the needs of a specialised Canadian fishing equipment brand.

---

## Screenshot

<!-- Add screenshots of the live website here. -->

### Homepage

![Northern Fishers homepage](./public/hero.png)

### Product showcase

![Northern Fishers product showcase](./public/productshowcase.png)

### Interactive carousel

![Northern Fishers image carousel](./public/carousel.png)

---

## Tech stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React 19 | Component-based user interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling and responsive layouts |
| Framer Motion | Animations and interactive transitions |
| Prisma 7 | Database ORM and data modelling |
| PostgreSQL | Relational database |
| Clerk | Authentication integration |
| Stripe | Payment integration |
| Zustand | Client-side state management |
| Vercel Blob | File and image storage integration |
| Resend | Email integration |
| Vercel Analytics | Website analytics |
| Lucide React | Interface icons |
| Embla Carousel | Carousel dependencies |

---

## How to run it

### Prerequisites

- Node.js
- pnpm
- PostgreSQL database
- Clerk account and application credentials
- Stripe account and API credentials
- Required environment variables

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd northern-fisher
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

Add the environment variables required by your application, including the PostgreSQL connection string and credentials for the integrations used by your implementation.

Refer to your deployment configuration or `.env.example` for the exact variable names.

### 4. Generate the Prisma client

```bash
pnpm prisma generate
```

### 5. Set up the database

Apply your Prisma migrations:

```bash
pnpm prisma migrate deploy
```

For local development, use:

```bash
pnpm prisma migrate dev
```

### 6. Start the development server

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

### 7. Build for production

```bash
pnpm build
pnpm start
```

---

## Hardest part and how I solved it

### Building a dynamic product experience around database-driven content

One of the main engineering challenges was creating a product presentation that remained visually engaging while using real database-backed content rather than hardcoded product information.

The homepage needed to coordinate multiple pieces of data, including the product being showcased and the images displayed in the gallery.

**How I approached it:**

I used Prisma with PostgreSQL to retrieve the active product and carousel images directly from the database.

The homepage fetches both datasets concurrently using `Promise.all()`, avoiding unnecessary sequential database queries.

```typescript
const [carouselImages, product] = await Promise.all([
  prisma.carouselImage.findMany({
    orderBy: {
      order: 'asc',
    },
  }),

  prisma.product.findFirst({
    where: {
      active: true,
    },
  }),
])
```

This allowed the homepage to remain component-driven while keeping its product and gallery content connected to the database.

### Creating smooth carousel transitions

Another challenge was making the product gallery feel like an immersive visual experience rather than a conventional image slider.

I implemented an interactive carousel using Framer Motion and React state.

The carousel supports:

- Animated image transitions.
- Previous and next navigation.
- Clickable preview cards.
- Layered card positioning.
- Animated image scaling and opacity.
- A visual progress indicator.

The active image is controlled through React state, while `AnimatePresence` and motion components handle transitions between images.

### Making product information discoverable by search engines

Product pages need more than attractive visuals. Search engines also need structured information about what is being sold.

I implemented SEO metadata using Next.js Metadata, including canonical URLs, Open Graph information, and Twitter card metadata.

I also generated Product structured data dynamically from the database.

The structured data includes:

- Product name.
- Description.
- Product image.
- Brand.
- SKU.
- Price.
- Currency.
- Availability.

This ensures that the structured product information is tied to the actual product record instead of being maintained separately as static content.

### Supporting an e-commerce data model

I designed the Prisma schema around the core relationships required for a product-based storefront.

The database includes:

- `Product` — product information, pricing, inventory, and active status.
- `Order` — customer details, shipping information, order totals, payment session reference, and status.
- `OrderItem` — individual products and quantities associated with an order.
- `CarouselImage` — gallery images with configurable display ordering.

Prices are stored as integers in cents to avoid floating-point currency precision issues.

The order model also stores a Stripe Checkout Session ID with a unique constraint, providing a structured reference between orders and payment sessions.

---

## Project details

**Project:** Northern Fishers  
**Industry:** Outdoor equipment / Ice fishing  
**Client:** Canadian business  
**Website:** https://northernfisher.com  
**Application type:** E-commerce website  
**Developer:** Built as a client project

