import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAdminData } from '@/context/AdminDataContext';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function DealsSection() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 13, minutes: 5, seconds: 15 });
  const { data: { deals } } = useAdminData();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds -= 1;
        if (seconds < 0) { seconds = 59; minutes -= 1; }
        if (minutes < 0) { minutes = 59; hours -= 1; }
        if (hours < 0) { hours = 5; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.deal-header-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
      });
      gsap.fromTo('.deal-card-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06,
        scrollTrigger: { trigger: '.deal-grid-v2', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <section ref={sectionRef} id="deals" className="section-padding bg-brand-surface">
      <div className="container-max">
        <div className="deal-header-v2 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-3">
              Limited Time Offers
            </span>
            <h2 className="text-display-sm md:text-display-md font-bold text-brand-text">
              Deals of the Day
            </h2>
            <p className="mt-2 text-brand-textSecondary text-sm max-w-md">
              Handpicked combos at special prices. Grab them before time runs out.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-16 bg-white rounded-xl border border-brand-border flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-brand-text">{formatNum(timeLeft.hours)}</span>
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider">Hrs</span>
            </div>
            <span className="text-lg font-bold text-brand-textLight">:</span>
            <div className="w-16 h-16 bg-white rounded-xl border border-brand-border flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-brand-text">{formatNum(timeLeft.minutes)}</span>
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider">Min</span>
            </div>
            <span className="text-lg font-bold text-brand-textLight">:</span>
            <div className="w-16 h-16 bg-white rounded-xl border border-brand-border flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-brand-text">{formatNum(timeLeft.seconds)}</span>
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider">Sec</span>
            </div>
          </div>
        </div>

        <div className="deal-grid-v2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
          {deals.map((deal) => {
            const progressPercent = Math.round((deal.soldCount / deal.totalStock) * 100);
            return (
              <button
                key={deal.id}
                onClick={() => navigate('/order')}
                className="deal-card-v2 group bg-white rounded-2xl overflow-hidden border border-brand-border card-hover"
              >
                <div className="relative aspect-[4/5] bg-brand-surface overflow-hidden">
                  <img
                    alt={`${deal.name} - deal`}
                    title={deal.name}
                    loading="lazy"
                    decoding="async"
                    width={280}
                    height={350}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600"
                    src={deal.image}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block px-2.5 py-1 bg-brand-primary text-white text-xs font-bold rounded-lg">
                      -{deal.discount}%
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-borderDark">
                    <div
                      className="h-full bg-brand-primary transition-all duration-700"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm text-brand-text group-hover:text-brand-primary transition-colors line-clamp-1">
                    {deal.name}
                  </h3>
                  <p className="text-xs text-brand-textMuted mt-1">{deal.weight}</p>
                  <div className="flex items-center gap-2 mt-2.5">
                    <span className="font-bold text-base text-brand-text">₹{deal.dealPrice}</span>
                    <span className="text-xs text-brand-textLight line-through">₹{deal.originalPrice}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5">
                    <div className="flex text-brand-gold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i key={i} className={`${i < Math.floor(deal.rating) ? 'ri-star-fill' : 'ri-star-line'} text-[10px]`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-brand-textMuted">({deal.reviews})</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/order')}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-brand-border text-brand-text font-semibold text-sm rounded-lg hover:border-brand-primary hover:text-brand-primary transition-all duration-200 group whitespace-nowrap"
          >
            View All Deals
            <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </section>
  );
}
