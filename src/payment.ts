import './style.css'
import gsap from 'gsap'

// Add specific styles for checkout
const style = document.createElement('style');
style.innerHTML = `
  .checkout-container { min-height: calc(100vh - 100px); display: flex; justify-content: center; }
  .checkout-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 4rem; max-width: 1200px; width: 100%; }
  
  .form-group { margin-bottom: 1.5rem; }
  .form-group label { display: block; font-family: var(--font-body); font-size: 0.8rem; font-weight: 700; margin-bottom: 0.5rem; letter-spacing: 1px; color: var(--color-espresso); }
  .form-input { width: 100%; padding: 1rem; border: 1px solid var(--color-border); background-color: transparent; font-family: var(--font-body); font-size: 1rem; color: var(--color-espresso); transition: border-color 0.3s; }
  .form-input:focus { outline: none; border-color: var(--color-accent); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

  .order-summary { background-color: #f5f5f5; padding: 2.5rem; border-radius: 4px; height: fit-content; }
  .summary-item { display: flex; align-items: center; gap: 1.5rem; }
  .summary-image { width: 80px; height: 80px; background-color: var(--color-cream); border-radius: 4px; overflow: hidden; }
  .summary-image img { width: 100%; height: 100%; object-fit: cover; }
  .summary-details h4 { font-family: var(--font-body); font-size: 1rem; margin-bottom: 0.2rem; }
  .summary-details p { font-size: 0.8rem; opacity: 0.7; }
  .summary-price { margin-left: auto; font-family: var(--font-body); font-weight: 700; }
  
  .total-row { display: flex; justify-content: space-between; margin-bottom: 0.8rem; font-family: var(--font-body); }
  .total-row.final { font-size: 1.2rem; font-weight: 700; border-top: 1px solid var(--color-border); padding-top: 1rem; margin-top: 0.5rem; }

  @media (max-width: 768px) {
    .checkout-grid { grid-template-columns: 1fr; display: flex; flex-direction: column-reverse; gap: 2rem; }
    .checkout-container { padding: 2rem 5%; }
  }
`;
document.head.appendChild(style);

// Custom Cursor Logic
const cursor = document.getElementById('custom-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

if (cursor && window.matchMedia("(min-width: 769px)").matches) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  gsap.ticker.add(() => {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    gsap.set(cursor, { x: cursorX, y: cursorY });
  });
}

// Fade in animation
gsap.from('.checkout-grid > div', {
  y: 30,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out'
});

// Razorpay Integration
const payButton = document.getElementById('rzp-button1');
if (payButton) {
  payButton.addEventListener('click', (e) => {
    e.preventDefault();

    const options = {
      "key": "YOUR_RAZORPAY_KEY", // Replace with your actual Razorpay Key ID
      "amount": "2200", // Amount in subunits (e.g. 2200 cents = $22.00)
      "currency": "USD",
      "name": "Ember & Bean Roasting Co",
      "description": "Ethiopia Yirgacheffe - 12oz",
      "handler": function (response: any) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
      },
      "prefill": {
        "name": "John Doe",
        "email": "hello@example.com",
        "contact": "9999999999"
      },
      "theme": {
        "color": "#bd5427"
      }
    };
    
    // @ts-ignore
    const rzp1 = new window.Razorpay(options);
    
    rzp1.on('payment.failed', function (response: any) {
      alert("Payment Failed: " + response.error.description);
    });

    rzp1.open();
  });
}
