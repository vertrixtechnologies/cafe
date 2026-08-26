import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Initialize Smooth Scrolling (Lenis)
const lenis = new Lenis({
  autoRaf: true,
});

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
  // Hero Animation
  const heroTl = gsap.timeline();
  heroTl.to('.hero-title .word', { y: 0, stagger: 0.1, duration: 1, ease: 'power4.out' }, 0);
  heroTl.to('.hero-description', { opacity: 1, duration: 1, ease: 'power2.out' }, 0.5);
  heroTl.to('.hero-buttons', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.7);

  // Product Grid Stagger
  gsap.from('.product-card', {
    scrollTrigger: {
      trigger: '.shop-section',
      start: 'top 70%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  });

  // Story Parallax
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

  gsap.from('.story-content', {
    scrollTrigger: {
      trigger: '.story-section',
      start: 'top 60%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  });

  // Values Stagger
  gsap.from('.values-section > div', {
    scrollTrigger: {
      trigger: '.values-section',
      start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power2.out'
  });
}
