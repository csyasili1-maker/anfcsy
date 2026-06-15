import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAdminData } from '@/context/AdminDataContext';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function NewFavorites() {
  const navigate = useNavigate();
  const { data: { orderingProducts } } = useAdminData();
  const newProducts = orderingProducts.slice(0, 6);
  const sectionRef = useRef<HTMLElement>(null);

  // ... existing code ...
  // ... keep all the rest of the file exactly the same ...
  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Sidebar */}
          <div className="nf-sidebar-v2 lg:w-[260px] flex-shrink-0">
            <span className="text-xs font-semibold tracking-[0.12em] uppercase text-brand-primary">
              Our Bestsellers
            </span>
            <h2 className="mt-3 text-display-sm md:text-display-md font-bold text-brand-text leading-tight">
              New &
              <span className="text-brand-primary"> Favorites</span>
            </h2>
            <p className="mt-4 text-brand-textSecondary text-sm leading-relaxed">
              Our most loved pickles, each jar handcrafted with pure sesame oil and the finest sun-ripened ingredients.
            </p>
            <button
              onClick={() => navigate('/order')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-text hover:text-brand-primary transition-colors duration-200 group"
            >
              View All
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="nf-grid-v2 grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 md:gap-x-6 md:gap-y-12">
              {newProducts.map((product) => (
                <div key={product.id} className="nf-card-v2 group relative flex flex-col">
                  <button
                    type="button"
                    onClick={() => navigate('/order')}
                    className="relative block w-full overflow-hidden rounded-2xl bg-brand-surface aspect-[4/5] border border-brand-border"
                  >
                    <img
                      alt={`${product.name} - Andhra's Native Flavours`}
                      title={product.name}
                      loading="lazy"
                      decoding="async"
                      width={280}
                      height={350}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-600 group-hover:scale-105"
                      src={product.images[0]}
                    />

                    {/* Tag */}
                    <div className="absolute top-3 left-3 z-10">
                      <span
                        className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-lg text-white ${
                          product.category.includes('Veg') && !product.category.includes('Non') ? 'bg-brand-primary' : 'bg-brand-primaryDark'
                        }`}
                      >
                        {product.category}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-brand-text/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                      <span className="px-5 py-2.5 bg-white rounded-lg text-sm font-semibold text-brand-primary border border-brand-border">
                        Quick View
                      </span>
                    </div>
                  </button>

                  <div className="mt-4 px-0.5">
                    <h3 className="text-sm md:text-base font-semibold text-brand-text group-hover:text-brand-primary transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-brand-textMuted line-clamp-1">{product.description.split('.')[0]}</p>
                    <div className="mt-2 flex items-center gap-1">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <i
                            key={i}
                            className={`text-[10px] ${
                              i < Math.floor(product.rating) ? 'ri-star-fill text-brand-gold' : 'ri-star-line text-brand-borderDark'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-brand-textMuted">({product.reviews})</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-base font-bold text-brand-text">₹{Object.values(product.prices)[0]}</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-brand-textMuted">Starting size {Object.keys(product.prices)[0]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
