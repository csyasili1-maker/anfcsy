import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAdminData } from '@/context/AdminDataContext';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: { testimonials } } = useAdminData();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.testim-header-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
      });
      gsap.fromTo('.testim-card-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: '.testim-grid-v2', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="reviews" className="section-padding bg-brand-surface">
      <div className="container-max">
        <div className="testim-header-v2 text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-3">
            Real Stories
          </span>
          <h2 className="text-display-sm md:text-display-md font-bold text-brand-text">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-brand-textSecondary text-sm max-w-xl mx-auto">
            Thousands of families across India have switched to our sesame oil pickles.
          </p>
        </div>

        <div className="testim-grid-v2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testim-card-v2 bg-white rounded-2xl border border-brand-border p-6 md:p-7 relative overflow-hidden card-hover"
            >
              <div className="absolute top-4 right-5 text-5xl font-serif text-brand-borderDark leading-none select-none pointer-events-none">
                &ldquo;
              </div>
              <p className="text-sm md:text-base text-brand-textSecondary leading-relaxed mb-5 relative z-10">
                {t.text}
              </p>
              <div className="w-10 h-0.5 bg-brand-primary/30 mb-4 rounded-full" />
              <div className="flex items-center gap-3">
                <img
                  alt={t.name}
                  title={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-brand-primaryLight flex-shrink-0"
                  loading="lazy"
                  decoding="async"
                  width={44}
                  height={44}
                  src={t.avatar}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-brand-text truncate">{t.name}</h4>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <i
                          key={j}
                          className={`text-[10px] ${j < t.rating ? 'ri-star-fill text-brand-gold' : 'ri-star-line text-brand-borderDark'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-brand-textMuted mt-0.5">
                    <i className="ri-map-pin-line text-[10px]" />
                    <span>{t.location}</span>
                    <span className="text-brand-borderDark">·</span>
                    <span className="truncate">{t.product}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}