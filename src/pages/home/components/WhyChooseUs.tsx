import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    number: '01',
    icon: 'ri-hand-heart-line',
    title: 'Handmade With Love',
    desc: 'Every jar is prepared by hand in small batches, following traditional Andhra recipes passed through generations.',
  },
  {
    number: '02',
    icon: 'ri-leaf-line',
    title: '100% Natural Ingredients',
    desc: 'Sun-dried spices, farm-fresh produce, pure cold-pressed oils. Zero artificial preservatives or colours.',
  },
  {
    number: '03',
    icon: 'ri-shield-check-line',
    title: 'Fresh on Order',
    desc: 'Non-veg pickles prepared only when you order. Veg pickles matured and packed fresh for every delivery.',
  },
  {
    number: '04',
    icon: 'ri-restaurant-line',
    title: 'Authentic Andhra Taste',
    desc: 'Recipes straight from Andhra kitchens. The spice levels, aroma, and texture taste exactly like home.',
  },
  {
    number: '05',
    icon: 'ri-truck-line',
    title: 'Pan India Delivery',
    desc: 'Secure, leak-proof packaging. Delivered across India. Free delivery within Hyderabad above ₹500.',
  },
  {
    number: '06',
    icon: 'ri-customer-service-2-line',
    title: 'Personal Support',
    desc: 'Order directly via WhatsApp. Get recommendations, custom orders, and instant replies from our team.',
  },
];

function AnimatedCounter({ value, suffix, isDecimal }: { value: number; suffix: string; isDecimal?: boolean }) {
  const [display, setDisplay] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = isDecimal ? +(value * eased).toFixed(1) : Math.floor(value * eased);
            setDisplay(current);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, isDecimal]);

  return (
    <div ref={counterRef}>
      <span className="text-3xl md:text-4xl font-bold text-brand-text">
        {isDecimal ? display.toFixed(1) : display.toLocaleString()}
      </span>
      <span className="text-3xl md:text-4xl font-bold text-brand-primary">{suffix}</span>
    </div>
  );
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.benefit-head-v3', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
      });
      gsap.fromTo('.benefit-card-v3', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05,
        scrollTrigger: { trigger: '.benefit-grid-v3', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-brand-surface">
      <div className="container-max">
        <div className="benefit-head-v3 text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-3">
            Why Choose Us
          </span>
          <h2 className="text-display-sm md:text-display-md font-bold text-brand-text">
            The Andhra&apos;s
            <span className="text-brand-primary"> Difference</span>
          </h2>
          <p className="mt-3 text-brand-textSecondary text-sm max-w-lg mx-auto">
            Six reasons why our pickles taste like home — and why thousands choose us every month.
          </p>
        </div>

        <div className="benefit-grid-v3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {benefits.map((b) => (
            <div
              key={b.number}
              className="benefit-card-v3 group bg-white rounded-2xl border border-brand-border p-6 card-hover"
            >
              <span className="text-4xl font-bold text-brand-borderDark group-hover:text-brand-primary/20 transition-colors duration-400">
                {b.number}
              </span>
              <div className="w-11 h-11 bg-brand-primaryLight rounded-xl flex items-center justify-center mt-3 mb-5 group-hover:bg-brand-primary/10 transition-all duration-400">
                <span className="w-5 h-5 flex items-center justify-center text-brand-primary">
                  <i className={`${b.icon} text-base`} />
                </span>
              </div>
              <h4 className="text-base font-semibold text-brand-text mb-2">{b.title}</h4>
              <p className="text-sm text-brand-textSecondary leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Counter Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-brand-border pt-14">
          <div className="text-center">
            <AnimatedCounter value={10000} suffix="+" />
            <p className="text-xs md:text-sm text-brand-textMuted mt-2">Happy Customers</p>
          </div>
          <div className="text-center">
            <AnimatedCounter value={4.9} suffix="" isDecimal />
            <p className="text-xs md:text-sm text-brand-textMuted mt-2">Average Rating</p>
          </div>
          <div className="text-center">
            <AnimatedCounter value={50000} suffix="+" />
            <p className="text-xs md:text-sm text-brand-textMuted mt-2">Jars Delivered</p>
          </div>
          <div className="text-center">
            <AnimatedCounter value={98} suffix="%" />
            <p className="text-xs md:text-sm text-brand-textMuted mt-2">Would Recommend</p>
          </div>
        </div>
      </div>
    </section>
  );
}