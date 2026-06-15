import { useEffect, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAdminData } from '@/context/AdminDataContext';
import { ANF_LOGO_URL } from '@/constants/brand';
import { useAuth } from '@/context/AuthContext';
import {
  categoryOrder,
  categoryLabels,
  categoryIcons,
} from '@/mocks/orderingProducts';
import type { OrderProduct } from '@/mocks/orderingProducts';
import CategorySection from './components/CategorySection';
import CartDrawer from './components/CartDrawer';

export default function OrderPage() {
  const { data: { orderingProducts } } = useAdminData();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { totalItems, totalPrice, setIsOpen } = useCart();
  const { user, logout } = useAuth();
  const requestedCategory = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string | null>(requestedCategory);

  useEffect(() => {
    setActiveCategory(requestedCategory);
  }, [requestedCategory]);

  const getProductsByCategory = (category: string) =>
    orderingProducts.filter((p: OrderProduct) => p.category === category);

  const categories = useMemo(() => {
    return categoryOrder.map((cat) => ({
      key: cat,
      label: categoryLabels[cat],
      icon: categoryIcons[cat],
      products: getProductsByCategory(cat),
    }));
  }, [orderingProducts]);

  const filteredCategories = activeCategory
    ? categories.filter((c) => c.key === activeCategory)
    : categories;

  const scrollToCategory = (catKey: string) => {
    setActiveCategory(catKey);
    setSearchParams({ category: catKey });
    const el = document.getElementById(`cat-${catKey}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A]">
      {/* Header */}
      <header className="sticky top-0 z-[80] bg-white/95 backdrop-blur-md border-b border-[#EBE5DD]">
        <div className="container-max py-3 flex items-center justify-between">
          {/* Left: Home button + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/home')}
              className="flex items-center gap-1.5 px-3 py-2 bg-[#FDFBF7] hover:bg-[#FDF2ED] rounded-lg border border-[#EBE5DD] hover:border-[#C25A3C] transition-all duration-200 group"
              title="Back to Home"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-home-4-line text-[#C25A3C] group-hover:text-[#A3482E] transition-colors" />
              </span>
              <span className="text-xs font-medium text-[#4A4A4A] group-hover:text-[#1A1A1A] hidden sm:inline transition-colors whitespace-nowrap">
                Home
              </span>
            </button>

            <button
              onClick={() => navigate('/home')}
              className="flex items-center gap-2.5"
            >
              <img
                src={ANF_LOGO_URL}
                alt="Andhra's Native Flavours"
                className="w-10 h-10 md:w-11 md:h-11 object-contain"
                width={44}
                height={44}
              />
              <div className="hidden sm:block">
                <span className="text-sm font-bold text-[#1A1A1A] tracking-wide">ANF</span>
                <span className="text-[10px] text-[#C25A3C] block -mt-0.5">Native Flavours</span>
              </div>
            </button>
          </div>

          {/* Category pills — desktop */}
          <nav className="hidden lg:flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => scrollToCategory(cat.key)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 border whitespace-nowrap ${
                  activeCategory === cat.key
                    ? 'bg-[#C25A3C] text-white border-[#C25A3C]'
                    : 'bg-white text-[#4A4A4A] border-[#EBE5DD] hover:border-[#C25A3C]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {activeCategory && (
              <button
                onClick={() => {
                  setActiveCategory(null);
                  setSearchParams({});
                }}
                className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#FDFBF7] text-[#8A8A8A] border border-[#EBE5DD] hover:border-[#C25A3C] whitespace-nowrap"
              >
                Show All
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <button
                onClick={logout}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#EBE5DD] text-xs font-semibold text-[#4A4A4A] hover:border-[#C25A3C] transition-colors"
              >
                <i className="ri-user-smile-line text-[#C25A3C]" />
                {user.name.split(' ')[0]}
              </button>
            ) : (
              <button
                onClick={() => navigate('/auth?mode=login')}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#EBE5DD] text-xs font-semibold text-[#4A4A4A] hover:border-[#C25A3C] transition-colors"
              >
                <i className="ri-user-line text-[#C25A3C]" />
                Login
              </button>
            )}

            {/* Cart button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FDF2ED] hover:bg-[#FDF2ED]/80 transition-colors"
            >
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-shopping-bag-3-line text-[#C25A3C]" />
              </span>
              <span className="text-xs font-semibold text-[#C25A3C] hidden sm:inline">
                ₹{totalPrice}
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#C25A3C] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category pills — mobile */}
        <div className="lg:hidden border-t border-[#EBE5DD]">
          <div className="container-max py-2 flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => scrollToCategory(cat.key)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 border shrink-0 whitespace-nowrap ${
                  activeCategory === cat.key
                    ? 'bg-[#C25A3C] text-white border-[#C25A3C]'
                    : 'bg-white text-[#4A4A4A] border-[#EBE5DD]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {activeCategory && (
              <button
                onClick={() => {
                  setActiveCategory(null);
                  setSearchParams({});
                }}
                className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#FDFBF7] text-[#8A8A8A] border border-[#EBE5DD] shrink-0 whitespace-nowrap"
              >
                Show All
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Page title */}
      <div className="container-max pt-8 pb-2">
        <h1 className="text-xl md:text-2xl font-bold text-[#1A1A1A]">
          Order Your Pickles
        </h1>
        <p className="text-xs text-[#8A8A8A] mt-1">
          Authentic Andhra pickles, handcrafted with traditional recipes
        </p>
      </div>

      {/* Category sections */}
      <div className="space-y-2">
        {filteredCategories.map((cat) => (
          <div key={cat.key} id={`cat-${cat.key}`}>
            <CategorySection
              title={cat.label}
              icon={cat.icon}
              products={cat.products}
            />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="container-max py-10 text-center border-t border-[#EBE5DD] mt-8">
        <p className="text-xs text-[#8A8A8A]">
          All pickles are made with pure sesame oil and natural ingredients
        </p>
        <button
          onClick={() => navigate('/home')}
          className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C25A3C] text-white rounded-lg text-xs font-semibold hover:bg-[#A3482E] transition-all duration-200 whitespace-nowrap"
        >
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-home-4-line" />
          </span>
          Back to Home
        </button>
      </div>

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
