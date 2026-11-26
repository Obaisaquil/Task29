# Shoe Store — Cart + Payment (React Context API)

Responsive shoe shop based on the supplied screen recording.

## Features
- Shoe product grid with Add to Cart buttons.
- Cart sidebar with item thumbnails, quantity decrement/increment and remove.
- Cart state shared app-wide using React Context + `useReducer`.
- Proceed to Payment button navigates to `/payment` using React Router.
- Payment page reads the same cart context and displays order summary + total.
- Return to Shopping link returns to the store without losing cart contents.
- Payment choices: Cash on Delivery and Credit Card.
- Credit-card form with basic client-side validation.
- Demo confirmation only — no real payment is processed and card details are not sent or stored.

## Run

```bash
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).

## Main implementation
- `src/context/CartContext.jsx`: Context provider, reducer and cart actions.
- `src/App.jsx`: routes and shared store layout.
- `src/pages/ShopPage.jsx`: product catalogue and cart.
- `src/pages/PaymentPage.jsx`: payment form and order summary.

## Important
This is a frontend assignment/demo. A production payment flow must use a payment provider (such as Stripe or Razorpay) with a secure backend. Never collect or store raw card details directly in a frontend application.
