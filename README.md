# herbal vedha

Herbal Vedha is a specialized e-commerce platform for herbal products. It allows customers to browse, search, and purchase herbal remedies seamlessly. Administrators have a dedicated dashboard to manage products, view customer orders, and analyze monthly sales.

## Features

- **Product Catalog & Search**: Browse and search through our curated list of herbal products.
- **Shopping Cart**: Add products to your cart, update quantities, and clear your cart.
- **QR Code Checkout**: Innovative "Pay Bill" checkout flow utilizing a simulated QR code payment method.
- **Customer Order History**: Registered users can view their past orders and payment statuses.
- **Admin Dashboard**:
  - **Product Management**: Admins can add new products (including image URLs) and delete existing ones.
  - **Order Management**: View all customer orders across the platform.
  - **Sales Report**: Automatically calculates and displays monthly sales totals.
- **Authentication**: Secure user registration and login powered by Netlify Identity, supporting distinct `user` and `admin` roles.
- **Data Storage**: Products and orders are securely persisted using Netlify Blobs.

## Technology Stack

- **Framework**: TanStack Start (React 19 + Vite)
- **Styling**: Tailwind CSS
- **Authentication**: Netlify Identity (`@netlify/identity`)
- **Database**: Netlify Blobs
- **Icons**: Lucide React

## Running Locally

To run this project locally, you will need the Netlify CLI to properly emulate the authentication and blob storage features.

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   *(Note: Since authentication relies on Netlify Identity and the `nf_jwt` cookie, you must test full authentication flows on a deployed Netlify preview or staging URL rather than localhost).*

## Deployment

This application is configured for seamless deployment to Netlify.

```bash
npm run build
```
