# UrbanChic – clothing store (React + Vite)

A full clothing web shop for men, women and children, rebuilt from your original project.

## Run it in VS Code
1. Install Node.js 18+ from https://nodejs.org
2. Open this folder in VS Code (File → Open Folder)
3. Open the terminal (Ctrl + `) and run:

```
npm install
npm run dev
```
The site opens at http://localhost:5173

## Demo login
- Email: demo@urbanchic.com
- Password: demo123
(or create your own account on the Register page)

## Coupon
Use `ROSE10` at checkout for 10% off.

## What's inside
- Home, Shop (Men / Women / Children, search, filters, sorting), Product details with size + quantity
- Bag with quantity controls, Checkout (address + Card / UPI / Cash on delivery), Order confirmation, My orders
- Register / Login (checkout needs login), Contact, Colour match (your Skin Analysis page)
- Product pictures are drawn as SVG in `src/components/GarmentImage.jsx`, so no image files are needed
- Edit products in `src/data/products.js`; change colours in the `:root` block of `src/index.css`

## Good to know
This is a demo. Accounts, orders and the bag are saved in the browser's localStorage and
payment is simulated. For a real shop you'd add a backend and a payment gateway (Razorpay/Stripe).
