import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAdminData } from '@/context/AdminDataContext';
import { categoryIcons, categoryLabels, categoryOrder } from '@/mocks/orderingProducts';

gsap.registerPlugin(ScrollTrigger);

const ALL_TAB = 'All';

export default function ShopCategories() {
  const navigate = useNavigate();
  const { data: { orderingProducts } } = useAdminData();
  const [activeTab, setActiveTab] = useState(ALL_TAB);
  const sectionRef = useRef<HTMLElement>(null);

  const categories = useMemo(() => {
    return categoryOrder
      .map((category) => ({
        category,
        label: categoryLabels[category],
        icon: categoryIcons[category],
        products: orderingProducts.filter((product) => product.category === category),
      }))
      .filter((group) => group.products.length > 0);
  }, [orderingProducts]);

  const visibleCategories = activeTab === ALL_TAB
    ? categories.slice(0, 4)
    : categories.filter((group) => group.category === activeTab);

  const goToShop = (category?: string) => {
    navigate(category ? `/order?category=${encodeURIComponent(category)}` : '/order');
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cat-header-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
      });
      gsap.fromTo('.cat-card-v2', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.04,
        scrollTrigger: { trigger: '.cat-grid-v2', start: 'top 88%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section ref={sectionRef} id="categories" className="section-padding bg-brand-surface">
      <div className="container-max">
        <div className="cat-header-v2 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary mb-3">
                Shop by Category
              </span>
              <h2 className="text-display-sm md:text-display-md font-bold text-brand-text">
                Shop Our Pickles
              </h2>
              <p className="mt-3 max-w-xl text-sm text-brand-textSecondary leading-relaxed">
                Browse the same pickle, masala, and combo categories from the shop page right here.
              </p>
            </div>
            <button
              onClick={() => goToShop()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-primary text-white rounded-lg text-sm font-semibold hover:bg-brand-primaryDark transition-colors whitespace-nowrap"
            >
              View All
              <i className="ri-arrow-right-line" />
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {[ALL_TAB, ...categories.map((group) => group.category)].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer border whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-brand-primary text-white border-brand-primary'
                    : 'bg-white text-brand-textSecondary border-brand-border hover:border-brand-primary/30 hover:text-brand-primary'
                }`}
              >
                {tab === ALL_TAB ? 'All' : categoryLabels[tab]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {visibleCategories.map((group) => (
            <div key={group.category}>
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-brand-border text-brand-primary">
                    <i className={`${group.icon} text-lg`} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-brand-text">{group.label}</h3>
                    <p className="text-xs text-brand-textMuted">{group.products.length} items available</p>
                  </div>
                </div>
                <button
                  onClick={() => goToShop(group.category)}
                  className="text-sm font-semibold text-brand-primary hover:text-brand-primaryDark whitespace-nowrap"
                >
                  View All
                </button>
              </div>

              <div className="cat-grid-v2 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                {group.products.slice(0, 4).map((product) => (
                  <button
                    key={product.id}
                    onClick={() => goToShop(group.category)}
                    className="cat-card-v2 group bg-white rounded-2xl border border-brand-border overflow-hidden card-hover text-left"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-white">
                      <img
                        alt={`${product.name} - Andhra's Native Flavours`}
                        title={product.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600"
                        src={product.images[0]}
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2 py-1 bg-brand-primary text-white text-[10px] font-semibold rounded-md">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="text-sm md:text-base font-semibold text-brand-text group-hover:text-brand-primary transition-colors leading-snug">
                        {product.name}
                      </h4>
                      <p className="mt-1 text-xs text-brand-textMuted line-clamp-2">
                        {product.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-base font-bold text-brand-text">
                          ₹{Object.values(product.prices)[0]}
                        </span>
                        <span className="text-[10px] text-brand-textMuted">
                          {Object.keys(product.prices)[0]}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
