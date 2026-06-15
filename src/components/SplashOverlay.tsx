import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import {
  categoryOrder,
  categoryLabels,
} from '@/mocks/orderingProducts';
import type { OrderProduct } from '@/mocks/orderingProducts';
import { useAdminData } from '@/context/AdminDataContext';
import { ANF_LOGO_URL } from '@/constants/brand';

type Step = 'logo' | 'selection' | 'quantity';

export default function SplashOverlay() {
  const { data: { orderingProducts } } = useAdminData();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [step, setStep] = useState<Step>('logo');
  const [visible, setVisible] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [quantities, setQuantities] = useState<Record<number, string>>({});
  const [isPremiumSelection, setIsPremiumSelection] = useState<Record<number, boolean>>({});

  // Only show non-combo products in splash
  const splashProducts = useMemo(() =>
    orderingProducts.filter((p) => !p.isCombo),
  [orderingProducts]);

  const productsByCategory = useMemo(() => {
    return categoryOrder
      .filter((cat) =>
        splashProducts.some((p) => p.category === cat)
      )
      .map((cat) => ({
        key: cat,
        label: categoryLabels[cat],
        products: splashProducts.filter((p) => p.category === cat),
      }));
  }, [splashProducts]);

  const selectedProducts = useMemo(() => {
    return splashProducts.filter((p) => selectedIds.has(p.id));
  }, [selectedIds, splashProducts]);

  const toggleProduct = useCallback((id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setQuantities((prevQ) => {
          const newQ = { ...prevQ };
          delete newQ[id];
          return newQ;
        });
        setIsPremiumSelection((prevP) => {
          const newP = { ...prevP };
          delete newP[id];
          return newP;
        });
      } else {
        next.add(id);
      }
      return next;
    });
  }, [splashProducts]);

  const setProductQuantity = useCallback((id: number, qty: string) => {
    setQuantities((prev) => ({ ...prev, [id]: qty }));
  }, []);

  const togglePremium = useCallback((id: number) => {
    setIsPremiumSelection((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleConfirmAndEnter = useCallback(() => {
    if (selectedProducts.length === 0) {
      setVisible(false);
      navigate('/order');
      return;
    }

    selectedProducts.forEach((p) => {
      const qty = quantities?.[p.id] || '250g';
      const isPremium = isPremiumSelection?.[p.id] || false;
      const prices = isPremium && p.premiumPrices ? p.premiumPrices : p.prices;
      const price = prices[qty] ?? Object.values(prices)[0];
      const name = isPremium ? `${p.name} (Premium)` : p.name;
      addItem({
        productId: p.id,
        name,
        image: p.images[0],
        quantity: qty,
        price,
      });
    });
    setVisible(false);
    navigate('/order');
  }, [selectedProducts, quantities, isPremiumSelection, addItem, navigate]);

  const handleGoHome = useCallback(() => {
    setVisible(false);
    navigate('/home');
  }, [navigate]);

  const totalPrice = selectedProducts.reduce((sum, p) => {
    const qty = quantities?.[p.id] || '250g';
    const isPremium = isPremiumSelection?.[p.id] || false;
    const prices = isPremium && p.premiumPrices ? p.premiumPrices : p.prices;
    return sum + (prices[qty] ?? Object.values(prices)[0]);
  }, 0);

  const allHaveQuantity = selectedProducts.every((p) => quantities?.[p.id]);

  // ========================
  // STEP 1: LOGO
  // ========================
  if (step === 'logo') {
    return (
      <div
        onClick={() => setStep('selection')}
        className="fixed inset-0 z-[200] bg-[#FDFBF7] flex flex-col items-center justify-center cursor-pointer select-none"
      >
        {/* Logo image */}
        <img
          src={ANF_LOGO_URL}
          alt="Andhra's Native Flavours"
          className="w-56 h-auto md:w-72 object-contain"
          width={288}
          height={288}
          loading="eager"
        />

        {/* Tap to enter */}
        <div className="mt-10 px-6 py-3 rounded-full text-sm font-medium tracking-wide text-white bg-[#C25A3C] shadow-sm">
          Tap to Enter
        </div>

        {/* Decorative bottom line */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          <div className="w-12 h-px bg-[#D5CEC4]" />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#C4A35A' }} />
          <div className="w-12 h-px bg-[#D5CEC4]" />
        </div>
      </div>
    );
  }

  if (!visible) return null;

  // ========================
  // STEP 2: PRODUCT SELECTION
  // ========================
  if (step === 'selection') {
    return (
      <div className="fixed inset-0 z-[200] bg-[#FDFBF7] flex flex-col">
        {/* Header */}
        <div className="shrink-0 pt-6 pb-4 px-4 md:px-6 border-b border-[#EBE5DD] bg-white">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1A1A1A]">
                Choose Your Pickles
              </h2>
              <p className="text-xs text-[#8A8A8A] mt-1">
                Tap the bottles to select your favorites
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleGoHome}
                className="flex items-center gap-1.5 px-3 py-2 bg-[#FDFBF7] hover:bg-[#FDF2ED] rounded-lg border border-[#EBE5DD] hover:border-[#C25A3C] transition-all duration-200 group whitespace-nowrap"
                title="Back to Home"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-home-4-line text-[#C25A3C] group-hover:text-[#A3482E] transition-colors" />
                </span>
                <span className="text-xs font-medium text-[#4A4A4A] group-hover:text-[#1A1A1A] hidden sm:inline transition-colors">
                  Home
                </span>
              </button>
              <button
                onClick={() => setStep('quantity')}
                className="px-4 py-2 text-xs font-medium text-[#8A8A8A] hover:text-[#1A1A1A] transition-colors whitespace-nowrap"
              >
                {selectedIds.size > 0 ? `Continue (${selectedIds.size})` : 'Skip'}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable product grid */}
        <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-24">
          <div className="max-w-5xl mx-auto">
            {productsByCategory.map((cat) => (
              <div key={cat.key} className="mt-6 first:mt-4">
                {/* Category header */}
                <h3 className="text-sm font-semibold text-[#4A4A4A] uppercase tracking-wide mb-3">
                  {cat.label}
                </h3>

                {/* Product grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                  {cat.products.map((product) => {
                    const isSelected = selectedIds.has(product.id);
                    return (
                      <button
                        key={product.id}
                        onClick={() => toggleProduct(product.id)}
                        className={`relative group rounded-2xl border-2 transition-all duration-200 cursor-pointer bg-white overflow-hidden ${
                          isSelected
                            ? 'border-[#C25A3C] shadow-[0_0_0_1px_#C25A3C]'
                            : 'border-transparent hover:border-[#EBE5DD]'
                        }`}
                      >
                        {/* Bottle image */}
                        <div className="relative aspect-square bg-[#FDFBF7] overflow-hidden">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            width={200}
                            height={200}
                          />
                          {/* Selection check */}
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-7 h-7 bg-[#C25A3C] rounded-full flex items-center justify-center">
                              <i className="ri-check-line text-white text-sm" />
                            </div>
                          )}
                          {/* Hover overlay */}
                          <div
                            className={`absolute inset-0 transition-colors duration-200 ${
                              isSelected
                                ? 'bg-[#C25A3C]/10'
                                : 'bg-black/0 group-hover:bg-black/5'
                            }`}
                          />
                        </div>

                        {/* Product name */}
                        <div className="px-2 py-2.5 text-center">
                          <p
                            className={`text-xs font-medium leading-tight transition-colors ${
                              isSelected ? 'text-[#C25A3C]' : 'text-[#1A1A1A]'
                            }`}
                          >
                            {product.name}
                          </p>
                          {product.badge && (
                            <span className="inline-block mt-1 px-2 py-0.5 bg-[#FDF2ED] text-[#C25A3C] text-[9px] font-semibold rounded-full">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom sticky bar */}
        <div className="shrink-0 px-4 md:px-6 py-4 border-t border-[#EBE5DD] bg-white">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <p className="text-xs text-[#8A8A8A]">
              {selectedIds.size === 0
                ? 'No items selected'
                : `${selectedIds.size} item${selectedIds.size > 1 ? 's' : ''} selected`}
            </p>
            <button
              onClick={() => setStep('quantity')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                selectedIds.size > 0
                  ? 'bg-[#C25A3C] text-white hover:bg-[#A3482E]'
                  : 'bg-[#EBE5DD] text-[#8A8A8A]'
              }`}
            >
              {selectedIds.size > 0 ? `Continue (${selectedIds.size})` : 'Skip Selection'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ========================
  // STEP 3: QUANTITY SELECTION
  // ========================
  return (
    <div className="fixed inset-0 z-[200] bg-[#FDFBF7] flex flex-col">
      {/* Header */}
      <div className="shrink-0 pt-6 pb-4 px-4 md:px-6 border-b border-[#EBE5DD] bg-white">
        <div className="flex items-center gap-4 max-w-3xl mx-auto">
          <button
            onClick={() => setStep('selection')}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FDFBF7] border border-[#EBE5DD] hover:border-[#C25A3C] transition-colors shrink-0"
          >
            <i className="ri-arrow-left-line text-[#1A1A1A]" />
          </button>
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-[#1A1A1A]">
              How Much Would You Like?
            </h2>
            <p className="text-xs text-[#8A8A8A] mt-1">
              Select the jar size for each pickle
            </p>
          </div>
          <button
            onClick={handleGoHome}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#FDFBF7] hover:bg-[#FDF2ED] rounded-lg border border-[#EBE5DD] hover:border-[#C25A3C] transition-all duration-200 group whitespace-nowrap"
            title="Back to Home"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-home-4-line text-[#C25A3C] group-hover:text-[#A3482E] transition-colors" />
            </span>
            <span className="text-xs font-medium text-[#4A4A4A] group-hover:text-[#1A1A1A] hidden sm:inline transition-colors">
              Home
            </span>
          </button>
        </div>
      </div>

      {/* Scrollable product list */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-24">
        <div className="max-w-3xl mx-auto">
          {selectedProducts.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#FDF2ED] mb-4">
                <i className="ri-shopping-bag-3-line text-[#C25A3C] text-2xl" />
              </div>
              <p className="text-sm text-[#8A8A8A] mb-6">
                You haven't selected any pickles yet
              </p>
              <button
                onClick={() => setStep('selection')}
                className="px-6 py-2.5 rounded-full text-sm font-semibold bg-[#C25A3C] text-white hover:bg-[#A3482E] transition-colors whitespace-nowrap"
              >
                Go Back &amp; Choose
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#EBE5DD]">
              {selectedProducts.map((product) => (
                <QuantityRow
                  key={product.id}
                  product={product}
                  selectedWeight={quantities[product.id] || ''}
                  onSelectWeight={(w) => setProductQuantity(product.id, w)}
                  isPremium={isPremiumSelection[product.id] || false}
                  onTogglePremium={() => togglePremium(product.id)}
                />
              ))}

              {/* Add more button */}
              <div className="py-5 text-center">
                <button
                  onClick={() => setStep('selection')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-dashed border-[#EBE5DD] text-xs font-medium text-[#8A8A8A] hover:border-[#C25A3C] hover:text-[#C25A3C] transition-colors"
                >
                  <i className="ri-add-line text-sm" />
                  Add More Pickles
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom sticky bar */}
      {selectedProducts.length > 0 && (
        <div className="shrink-0 px-4 md:px-6 py-4 border-t border-[#EBE5DD] bg-white">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wide">Total</p>
              <p className="text-xl font-bold text-[#1A1A1A]">₹{totalPrice}</p>
            </div>
            <button
              onClick={handleConfirmAndEnter}
              disabled={!allHaveQuantity}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                allHaveQuantity
                  ? 'bg-[#C25A3C] text-white hover:bg-[#A3482E]'
                  : 'bg-[#EBE5DD] text-[#8A8A8A] cursor-not-allowed'
              }`}
            >
              {allHaveQuantity ? 'Add to Cart &amp; Enter' : 'Pick a size for each'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ========================
// Quantity Row Sub-component
// ========================
function QuantityRow({
  product,
  selectedWeight,
  onSelectWeight,
  isPremium,
  onTogglePremium,
}: {
  product: OrderProduct;
  selectedWeight: string;
  onSelectWeight: (w: string) => void;
  isPremium: boolean;
  onTogglePremium: () => void;
}) {
  const activePrices = isPremium && product.premiumPrices
    ? product.premiumPrices
    : product.prices;
  const weightOptions = Object.keys(activePrices);

  return (
    <div className="py-4 flex items-center gap-4">
      {/* Bottle image */}
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-[#FDFBF7] border border-[#EBE5DD] shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
          width={80}
          height={80}
        />
      </div>

      {/* Info + weight selector */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-[#1A1A1A] truncate">
            {product.name}
          </h4>
          {product.premiumPrices && (
            <div className="flex items-center bg-[#FDFBF7] rounded-md border border-[#EBE5DD] overflow-hidden">
              <button
                onClick={onTogglePremium}
                className={`px-2 py-0.5 text-[9px] font-medium transition-colors ${
                  !isPremium ? 'bg-[#C25A3C] text-white' : 'text-[#8A8A8A]'
                }`}
              >
                Reg
              </button>
              <button
                onClick={onTogglePremium}
                className={`px-2 py-0.5 text-[9px] font-medium transition-colors ${
                  isPremium ? 'bg-[#C25A3C] text-white' : 'text-[#8A8A8A]'
                }`}
              >
                Prm
              </button>
            </div>
          )}
        </div>
        {product.badge && (
          <span className="inline-block mt-0.5 text-[9px] text-[#C25A3C] font-medium">
            {product.badge}
          </span>
        )}

        {/* Weight pills */}
        <div className="flex gap-2 mt-2.5 flex-wrap">
          {weightOptions.map((w) => {
            const price = activePrices[w];
            const isSelected = selectedWeight === w;
            return (
              <button
                key={w}
                onClick={() => onSelectWeight(w)}
                className={`flex-1 py-2 px-2 rounded-lg border text-xs font-medium transition-all duration-200 whitespace-nowrap min-w-[60px] ${
                  isSelected
                    ? 'bg-[#C25A3C] text-white border-[#C25A3C]'
                    : 'bg-white text-[#4A4A4A] border-[#EBE5DD] hover:border-[#C25A3C]'
                }`}
              >
                <span className="block text-[11px]">{w}</span>
                <span
                  className={`block text-[10px] mt-0.5 ${
                    isSelected ? 'text-white/80' : 'text-[#8A8A8A]'
                  }`}
                >
                  ₹{price}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price display for selected weight */}
      {selectedWeight && (
        <div className="text-right shrink-0">
          <span className="text-sm font-bold text-[#C25A3C]">
            ₹{activePrices[selectedWeight]}
          </span>
          <span className="block text-[10px] text-[#8A8A8A]">{selectedWeight}</span>
          {isPremium && (
            <span className="block text-[9px] text-[#C25A3C] font-medium">Premium</span>
          )}
        </div>
      )}
    </div>
  );
}
