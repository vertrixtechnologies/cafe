import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Initialize Smooth Scrolling (Lenis), synced with GSAP's ticker so
// ScrollTrigger-based animations stay in sync with the smooth scroll position
const lenis = new Lenis();

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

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

  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', (e) => {
      const text = (e.currentTarget as HTMLElement).getAttribute('data-cursor');
      if (cursor) {
        cursor.innerHTML = text || '';
        cursor.classList.add('active');
      }
    });
    el.addEventListener('mouseleave', () => {
      if (cursor) {
        cursor.innerHTML = '';
        cursor.classList.remove('active');
      }
    });
  });
}

// Initialize Animations immediately
initAnimations();

function initAnimations() {
  // Hero Animation (Only animate the words, the rest is handled by CSS fade-in)
  const heroTl = gsap.timeline();
  heroTl.to('.hero-title .word', { y: 0, stagger: 0.1, duration: 1, ease: 'power4.out' }, 0);

  // Story Parallax (Keep this as it's a scroll-scrub effect)
  gsap.to('.story-bg', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
}

// Intersection Observer for CSS Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // Stop observing once visible
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .slide-up').forEach(element => {
  observer.observe(element);
});

