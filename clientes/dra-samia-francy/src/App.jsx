import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Treatments from './components/Treatments.jsx';
import Implants from './components/Implants.jsx';
import Journey from './components/Journey.jsx';
import Faq from './components/Faq.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

const revealSelector = '.hero-copy, .hero-media, .about-media, .about-copy, .section-head, .treatment-card, .implants-copy, .benefit-list li, .journey-step, .faq-intro, .faq-list, .booking-card, .location, .footer-cta';

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll(revealSelector);
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Treatments />
        <Implants />
        <Journey />
        <Faq />
        <Booking />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
