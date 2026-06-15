import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnnouncementBar from './components/AnnouncementBar';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DealsSection from './components/DealsSection';
import NewFavorites from './components/NewFavorites';
import ShopCategories from './components/ShopCategories';
import CraftsmanshipPromise from './components/CraftsmanshipPromise';
import GoogleReviews from './components/GoogleReviews';
import TestimonialsSection from './components/TestimonialsSection';
import StorySection from './components/StorySection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-white text-brand-text overflow-x-hidden">
      <AnnouncementBar />
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <DealsSection />
        <NewFavorites />
        <ShopCategories />
        <CraftsmanshipPromise />
        <GoogleReviews />
        <TestimonialsSection />
        <StorySection />
        <Newsletter />
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/916303006765"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-brand-primary hover:bg-brand-primaryDark rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Order on WhatsApp"
      >
        <span className="w-7 h-7 flex items-center justify-center text-white">
          <i className="ri-whatsapp-line text-2xl" />
        </span>
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-white text-brand-text text-xs font-medium rounded-lg border border-brand-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Order Now
        </span>
      </a>
    </div>
  );
}