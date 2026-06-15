import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: 'ri-heart-pulse-line',
    title: 'Heart-Healthy Fats',
    desc: 'Pure sesame oil is rich in monounsaturated fats that support cardiovascular health, unlike traditional mustard oil.',
  },
  {
    icon: 'ri-drop-line',
    title: 'No Acidity or Burn',
    desc: 'Sesame oil is gentle on the stomach. Enjoy spicy pickles without acidity, heartburn, or throat burn.',
  },
  {
    icon: 'ri-sun-line',
    title: 'Rich in Antioxidants',
    desc: 'Packed with polyphenols and Vitamin E, our sesame oil pickles offer antioxidant benefits with every serving.',
  },
  {
    icon: 'ri-seedling-line',
    title: 'Cold-Pressed Purity',
    desc: 'We use only first cold-pressed pure sesame oil. No heat, no chemicals — just pure, golden goodness.',
  },
  {
    icon: 'ri-flashlight-line',
    title: 'Better Nutrient Absorption',
    desc: 'Sesame oil helps your body absorb fat-soluble vitamins from the spices and vegetables in every jar.',
  },
  {
    icon: 'ri-restaurant-line',
    title: 'Lighter, Cleaner Taste',
    desc: 'The subtle nutty notes of sesame oil let authentic spice flavours shine — no overpowering pungency.',
  },
];

export default function CraftsmanshipPromise() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.promise-left-v2', { opacity: 0, x: -20 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.fromTo('.promise-right-v2', { opacity: 0, x: 20 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      });
      gsap.fromTo('.benefit-card-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06,
        scrollTrigger: { trigger: '.benefits-grid-v2', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white border-t border-brand-border overflow-hidden">
      <div className="container-max">
        {/* Top split */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-20">
          <div className="promise-left-v2 lg:w-1/2 flex-shrink-0">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                alt="Cold-pressed pure sesame oil - Andhra's Native Flavours"
                title="Andhra's Native Flavours - Pure Sesame Oil Pickles"
                className="w-full h-[350px] md:h-[450px] object-cover object-top"
                loading="lazy"
                decoding="async"
                src="https://readdy.ai/api/search-image?query=close%20up%20of%20golden%20sesame%20oil%20being%20poured%20from%20a%20glass%20bottle%20over%20fresh%20Indian%20spices%20on%20white%20marble%20surface%20natural%20daylight%20clean%20editorial%20photography%20artistic%20composition%20warm%20tones%20soft%20shadows&width=400&height=500&seq=v6craft1&orientation=portrait"
              />
              <div className="absolute bottom-5 left-5 bg-white rounded-xl px-5 py-3 border border-brand-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primaryLight rounded-xl flex items-center justify-center">
                    <i className="ri-oil-line text-brand-primary text-lg" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-text">100% Sesame Oil</p>
                    <p className="text-xs text-brand-textMuted">Zero Mustard Oil</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="promise-right-v2 lg:w-1/2">
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-4">
              Our Promise
            </span>
            <h2 className="text-display-sm md:text-display-md font-bold text-brand-text leading-tight">
              Pickles Made with
              <span className="text-brand-primary"> Pure Sesame Oil</span>
            </h2>
            <p className="mt-5 text-brand-textSecondary leading-relaxed text-base max-w-lg">
              For generations, Indian pickles have been synonymous with mustard oil — heavy, pungent, and hard on the stomach. We changed that. Our pickles are handcrafted using only pure cold-pressed sesame oil, preserving every spice note while being gentle on your body.
            </p>
            <p className="mt-4 text-brand-textSecondary leading-relaxed max-w-lg">
              Sesame oil brings a lighter mouthfeel, cleaner aftertaste, and genuine health benefits. It doesn&apos;t overpower the spices. It elevates them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/916303006765"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primaryDark transition-all duration-300 whitespace-nowrap"
              >
                Explore Pickles
                <i className="ri-arrow-right-line" />
              </a>
            </div>
            <div className="mt-10 pt-8 border-t border-brand-border grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-bold text-brand-text">0%</p>
                <p className="text-xs text-brand-textMuted mt-1">Mustard Oil</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-text">100%</p>
                <p className="text-xs text-brand-textMuted mt-1">Sesame Oil</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-text">21</p>
                <p className="text-xs text-brand-textMuted mt-1">Days Matured</p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits heading */}
        <div className="text-center mb-12">
          <h3 className="text-xl md:text-2xl font-bold text-brand-text">
            Why Sesame Oil Makes All the Difference
          </h3>
          <p className="mt-2 text-sm text-brand-textSecondary max-w-md mx-auto">
            Every benefit, backed by tradition and modern nutrition
          </p>
        </div>

        {/* Benefits grid */}
        <div className="benefits-grid-v2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="benefit-card-v2 group bg-brand-surface rounded-2xl border border-brand-border p-6 card-hover"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 border border-brand-border group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300">
                <i className={`${b.icon} text-lg text-brand-primary group-hover:text-white transition-colors duration-300`} />
              </div>
              <h4 className="text-base font-semibold text-brand-text mb-2">{b.title}</h4>
              <p className="text-sm text-brand-textSecondary leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}