# Eman - Fashion-Tech E-Commerce Platform

A modern, premium fashion-tech web application that merges AI-driven virtual try-on technology with a luxury clothing e-commerce platform.

## Features

- 🛍️ **E-Commerce Platform**: Full-featured shopping experience with product listings, cart, and checkout
- 👤 **User Authentication**: NextAuth.js with Google OAuth and Email/Password authentication
- 🎨 **Virtual Try-On**: Integration placeholders for PICTOFiT or 3DLOOK SDK
- 👔 **Wardrobe Management**: Save favorite items and get AI styling recommendations
- 💳 **Stripe Integration**: Secure payment processing
- 🎨 **Monochrome Design**: Beautiful black-and-white Apple-inspired UI
- 📱 **Responsive**: Fully optimized for mobile, tablet, and desktop
- 🔐 **Admin Dashboard**: Manage products and orders

## Tech Stack

- **Framework**: Next.js 15+ (App Router) with TypeScript
- **UI & Styling**: Tailwind CSS + Shadcn UI
- **Backend**: Next.js API routes with MongoDB (Mongoose)
- **Database**: MongoDB Atlas
- **Authentication**: NextAuth.js v5
- **Payment**: Stripe
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account or local MongoDB instance
- Stripe account (for payments)
- Google OAuth credentials (optional, for Google sign-in)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd eman_investment_memorandum
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your environment variables in `.env.local`:
- `MONGODB_URI`: Your MongoDB connection string
- `NEXTAUTH_SECRET`: Generate a random secret (e.g., `openssl rand -base64 32`)
- `NEXTAUTH_URL`: Your app URL (e.g., `http://localhost:3000`)
- `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: From your Stripe dashboard
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: From Google Cloud Console (optional)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard
│   ├── auth/              # Authentication pages
│   ├── shop/              # Product pages
│   ├── profile/           # User profile
│   ├── wardrobe/          # User wardrobe
│   └── checkout/          # Checkout flow
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── navbar.tsx        # Navigation bar
│   └── footer.tsx        # Footer
├── lib/                   # Utility functions
│   ├── auth.ts           # NextAuth configuration
│   ├── mongodb.ts        # MongoDB connection
│   └── utils.ts          # Utility functions
├── models/               # MongoDB models
│   ├── User.ts
│   ├── Product.ts
│   └── Order.ts
└── types/                # TypeScript type definitions
```

## Key Features Implementation

### Authentication
- Email/Password authentication with bcrypt hashing
- Google OAuth integration
- Protected routes and admin access control

### Products
- CRUD operations for products
- Category and size filtering
- Image gallery support
- Stock management

### Shopping Cart
- Local storage persistence
- Quantity management
- Size selection

### Checkout
- Stripe Checkout integration
- Order management
- Webhook handling for payment confirmation

### Virtual Try-On
- Avatar creation with body measurements
- Integration placeholders for PICTOFiT/3DLOOK
- Mock implementation ready for SDK integration

### Admin Dashboard
- Product management
- Order status updates
- User role management

## Environment Variables

See `.env.example` for all required environment variables.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add all environment variables
4. Deploy

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Add it to `MONGODB_URI` in your environment variables

### Stripe Setup

1. Create a Stripe account
2. Get your API keys from the dashboard
3. Set up webhook endpoint: `https://yourdomain.com/api/checkout/webhook`
4. Add webhook secret to environment variables

## Future Enhancements

- [ ] Cloudinary integration for image uploads
- [ ] PICTOFiT/3DLOOK SDK integration for virtual try-on
- [ ] AI styling recommendations (ML model integration)
- [ ] Email notifications
- [ ] Order tracking
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Multi-language support

## License

Private - Eman Investment Memorandum

## Support

For issues and questions, please contact the development team.
