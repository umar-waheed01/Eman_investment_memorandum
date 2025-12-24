# Eman Fashion-Tech App - Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory with:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=generate_with_openssl_rand_-base64_32
   GOOGLE_CLIENT_ID=your_google_client_id (optional)
   GOOGLE_CLIENT_SECRET=your_google_client_secret (optional)
   STRIPE_SECRET_KEY=your_stripe_secret_key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

## Features Implemented

✅ **Authentication**
- Email/Password sign up and sign in
- Google OAuth integration
- Protected routes
- Admin role management

✅ **E-Commerce**
- Product listing with filters (category, sort)
- Product detail pages with image gallery
- Shopping cart with local storage
- Stripe checkout integration
- Order management

✅ **User Features**
- User profile with avatar data
- Body measurements tracking
- Wardrobe/closet for saved items
- Virtual try-on page (mock implementation)

✅ **Admin Dashboard**
- Product CRUD operations
- Order status management
- User management

✅ **UI/UX**
- Monochrome black & white design
- Responsive layout
- Smooth animations with Framer Motion
- Modern Apple-inspired aesthetic

## Next Steps for Production

1. **Image Upload**
   - Integrate Cloudinary for product images and avatars
   - Update `/api/avatar/upload/route.ts` with Cloudinary SDK

2. **Virtual Try-On**
   - Integrate PICTOFiT or 3DLOOK SDK
   - Update `/app/try-on/[id]/page.tsx` with real SDK calls
   - Implement size recommendation algorithm

3. **AI Stylist**
   - Add ML model for outfit recommendations
   - Implement mix & match logic in `/app/wardrobe/page.tsx`

4. **Email Notifications**
   - Set up email service (SendGrid, Resend, etc.)
   - Add order confirmation emails
   - Add password reset functionality

5. **Testing**
   - Add unit tests
   - Add integration tests
   - Set up E2E testing

6. **Performance**
   - Add image optimization
   - Implement caching strategies
   - Add loading states and skeletons

7. **Security**
   - Add rate limiting
   - Implement CSRF protection
   - Add input validation and sanitization

## Creating Admin User

To create an admin user, you can either:
1. Manually update the user document in MongoDB to set `role: "admin"`
2. Add an admin creation script in `/scripts/create-admin.ts`

## Stripe Webhook Setup

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/checkout/webhook`
3. Select events: `checkout.session.completed`
4. Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

## MongoDB Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get connection string
4. Add to `MONGODB_URI` in `.env.local`

## Deployment Checklist

- [ ] Set all environment variables in Vercel
- [ ] Configure MongoDB Atlas IP whitelist
- [ ] Set up Stripe webhook endpoint
- [ ] Configure custom domain
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure analytics
- [ ] Set up monitoring

