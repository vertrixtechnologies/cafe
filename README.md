# Ember & Bean Roasting Co. - Premium E-Commerce Template

A high-end, fully responsive, and heavily animated e-commerce template built specifically for modern coffee roasteries and cafes. This project was designed to showcase premium branding through fluid micro-interactions, cinematic scroll effects, and a seamlessly integrated checkout experience.

## ✨ Features

- **Cinematic Scroll Animations:** Powered by [GSAP](https://greensock.com/gsap/) and ScrollTrigger, featuring staggered fade-ups and dynamic parallax backgrounds.
- **Buttery Smooth Scrolling:** Integrated with [Lenis](https://lenis.studiofreight.com/) to ensure silky smooth mouse wheel interactions, enhancing the premium feel.
- **Custom Micro-interactions:** Includes a custom magnetic cursor and satisfying hover zooms on all product imagery.
- **Responsive Layout:** Built with a fluid, mobile-first approach ensuring the e-commerce layout looks perfect on all devices.
- **Razorpay Integration:** A dedicated checkout page (`payment.html`) pre-wired with the Razorpay Checkout gateway for secure payments.

## 🛠 Tech Stack

- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** TypeScript & HTML5
- **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
- **Animation:** GSAP (ScrollTrigger) & Lenis
- **Payments:** Razorpay Checkout JS

## 🚀 Getting Started

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/vertrixtechnologies/cafe.git
cd cafe
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`.

## 💳 Testing the Payment Gateway

To test the Razorpay integration:
1. Open the local development server.
2. Click **ADD TO CART** on any of the featured roasts to navigate to the checkout page.
3. Click the **PAY $22.00** button to launch the Razorpay modal.

*(Note: The integration currently uses a placeholder API key. To process actual test transactions, replace `YOUR_RAZORPAY_KEY` in `src/payment.ts` with your Razorpay Test Key ID).*

---
*Designed & Developed as a premium demo by Vertrix Technologies.*
