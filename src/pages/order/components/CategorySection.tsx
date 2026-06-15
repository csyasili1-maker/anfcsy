import { useRef } from 'react';
import ProductCard from './ProductCard';
import type { OrderProduct } from '@/mocks/orderingProducts';

interface CategorySectionProps {
  title: string;
  icon: string;
  products: OrderProduct[];
}

export default function CategorySection({ title, icon, products }: CategorySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="py-10 md:py-14">
      <div className="container-max">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <span className="w-10 h-10 flex items-center justify-center bg-[#FDF2ED] rounded-xl shrink-0">
            <i className={`${icon} text-[#C25A3C] text-lg`} />
          </span>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-[#1A1A1A]">{title}</h2>
            <p className="text-[11px] text-[#8A8A8A] mt-0.5">{products.length} items</p>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}