# E-Commerce Dashboard

A modern, server-side rendered e-commerce dashboard built with Next.js 14, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 14 (App Router) with Server-Side Rendering
- **Data Fetching:** React Query (TanStack Query)
- **Form Validation:** Zod with React Hook Form
- **Data Visualization:** Recharts
- **Database:** MongoDB with Mongoose
- **Image Storage:** Cloudinary
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Features

- 🚀 Server-Side Rendering (SSR) with Next.js 14 App Router
- 🔐 Authentication system with protected routes
- 📊 Comprehensive dashboard with overview, products, orders, customers, and analytics
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design
- 🔍 Type-safe with TypeScript
- ⚡ Fast data fetching with React Query
- ✅ Form validation with Zod
- 📈 Interactive charts with Recharts
- 🗄️ MongoDB database integration
- 🖼️ Cloudinary image upload support

## Workflow

1. **Admin requests the dashboard page** → Server fetches product data from the API or database
2. **Page is rendered on the server** and sent to the browser
3. **Admin interacts with product forms and charts** → Product data is created, updated, or deleted
4. **UI refreshes** by re-fetching the latest data using React Query

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB database (local or MongoDB Atlas)
- Cloudinary account (optional, for image uploads)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce-dashboard

# Optional: Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. Seed the database (creates default admin user and sample data):

```bash
npx ts-node scripts/seed.ts
```

4. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You'll be redirected to the login page.

### Admin Credentials

**Default Admin Account:**
- **Email:** `admin@dashboard.com`
- **Password:** `admin123`

> **Note:** The admin user is automatically created when you run the seed script. If you need to create it manually, run `npx ts-node scripts/createAdmin.ts`

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/                  # API routes
│   │   ├── auth/             # Authentication endpoints
│   │   │   ├── login/        # Login endpoint
│   │   │   ├── logout/       # Logout endpoint
│   │   │   └── me/           # Get current user
│   │   ├── products/         # Product CRUD endpoints
│   │   ├── orders/           # Order endpoints
│   │   └── stats/            # Dashboard statistics
│   ├── dashboard/            # Dashboard pages (SSR, protected)
│   │   ├── page.tsx          # Overview
│   │   ├── products/         # Products page
│   │   ├── orders/           # Orders page
│   │   ├── customers/        # Customers page
│   │   ├── analytics/        # Analytics page
│   │   └── settings/         # Settings page
│   ├── login/                # Login page
│   │   └── page.tsx
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/               # Reusable components
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── DashboardLayout.tsx   # Dashboard layout wrapper
│   ├── StatCard.tsx          # Statistics card component
│   ├── DataTable.tsx         # Data table component
│   ├── ProductForm.tsx       # Product form with validation
│   ├── ProductModal.tsx      # Product modal
│   ├── DashboardClient.tsx   # Dashboard client component
│   ├── AnalyticsCharts.tsx   # Analytics charts
│   └── Providers.tsx         # React Query provider
├── lib/
│   ├── hooks/                # React Query hooks
│   │   ├── useProducts.ts    # Product hooks
│   │   ├── useOrders.ts      # Order hooks
│   │   └── useStats.ts       # Stats hooks
│   ├── mongodb.ts            # MongoDB connection
│   ├── auth.ts               # Authentication utilities
│   ├── validations.ts        # Zod schemas
│   └── cloudinary.ts         # Cloudinary integration
├── models/                   # Mongoose models
│   ├── Product.ts            # Product model
│   ├── Order.ts              # Order model
│   └── Admin.ts              # Admin user model
├── middleware.ts             # Next.js middleware for route protection
└── scripts/                  # Utility scripts
    ├── seed.ts               # Database seeding script
    └── createAdmin.ts        # Create admin user script
```

## Pages

- **Dashboard Overview** (`/dashboard`) - Key metrics and recent orders with React Query
- **Products** (`/dashboard/products`) - Product inventory management with CRUD operations
- **Orders** (`/dashboard/orders`) - Order management and tracking
- **Customers** (`/dashboard/customers`) - Customer database aggregated from orders
- **Analytics** (`/dashboard/analytics`) - Business insights with Recharts visualizations
- **Settings** (`/dashboard/settings`) - Dashboard configuration

## API Routes

### Authentication
- `POST /api/auth/login` - Login with email and password
- `POST /api/auth/logout` - Logout current user
- `GET /api/auth/me` - Get current authenticated user

### Products
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create a new product
- `GET /api/products/[id]` - Fetch a single product
- `PUT /api/products/[id]` - Update a product
- `DELETE /api/products/[id]` - Delete a product

### Orders
- `GET /api/orders` - Fetch all orders
- `POST /api/orders` - Create a new order

### Statistics
- `GET /api/stats` - Fetch dashboard statistics

## Technologies

- [Next.js 14](https://nextjs.org/) - React framework with SSR
- [React Query](https://tanstack.com/query) - Data fetching and caching
- [Zod](https://zod.dev/) - Schema validation
- [React Hook Form](https://react-hook-form.com/) - Form management
- [Recharts](https://recharts.org/) - Chart library
- [MongoDB](https://www.mongodb.com/) - Database
- [Mongoose](https://mongoosejs.com/) - MongoDB ODM
- [Cloudinary](https://cloudinary.com/) - Image storage
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide React](https://lucide.dev/) - Icon library
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) - Password hashing

## License

MIT