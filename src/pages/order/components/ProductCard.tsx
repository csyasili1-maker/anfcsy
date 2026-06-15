import { useState, useCallback } from 'react';
import type { OrderProduct } from '@/mocks/orderingProducts';
import { useCart } from '@/context/CartContext';
import { ANF_LOGO_URL } from '@/constants/brand';

interface ProductCardProps {
  product: OrderProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState<string>('250g');
  const [isPremium, setIsPremium] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const activePrices = isPremium && product.premiumPrices
    ? product.premiumPrices
    : product.prices;

  const weights = Object.keys(activePrices);
  const isCombo = product.isCombo || weights.length === 1;

  const currentPrice = activePrices[selectedWeight] ?? Object.values(activePrices)[0];

  const handleAddToCart = useCallback(() => {
    const qty = isCombo ? 'Pack' : selectedWeight;
    const name = isPremium && product.premiumPrices
      ? `${product.name} (Premium)`
      : product.name;
    addItem({
      productId: product.id,
      name,
      image: product.images[0],
      quantity: qty,
      price: currentPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [addItem, product, selectedWeight, currentPrice, isCombo, isPremium]);

  const nextImage = useCallback(() => {
    setActiveImage((prev) => (prev + 1) % product.images.length);
  }, [product.images.length]);

  const prevImage = useCallback(() => {
    setActiveImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  }, [product.images.length]);

  return (
    <div className="bg-white rounded-2xl border border-[#EBE5DD] overflow-hidden flex flex-col card-hover">
      {/* Image Carousel */}
      <div className="relative w-full aspect-[4/5] bg-[#FDFBF7] overflow-hidden group">
        {/* Logo Overlay */}
        <div className="absolute top-3 left-3 z-20 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm border border-[#EBE5DD]/50">
            <img
              src={ANF_LOGO_URL}
              alt="ANF Logo"
              className="h-10 w-auto object-contain"
              loading="eager"
            />
          </div>
        </div>

        {product.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${product.name} ${idx + 1}`}
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            onError={(event) => {
              event.currentTarget.src = ANF_LOGO_URL;
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              idx === activeImage ? 'opacity-100' : 'opacity-0'
            }`}
            width={800}
            height={1000}
          />
        ))}

        {/* Carousel arrows */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            prevImage();
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white z-10"
          aria-label="Previous image"
        >
          <i className="ri-arrow-left-s-line text-[#1A1A1A]" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextImage();
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white z-10"
          aria-label="Next image"
        >
          <i className="ri-arrow-right-s-line text-[#1A1A1A]" />
        </button>

        {/* Image dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {product.images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage(idx);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                idx === activeImage ? 'bg-[#C25A3C] w-4' : 'bg-white/80 hover:bg-white'
              }`}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#C25A3C] text-white text-[10px] font-semibold rounded-md tracking-wide">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Name & rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#1A1A1A] leading-tight">
            {product.name}
          </h3>
          <div className="flex items-center gap-0.5 shrink-0">
            <i className="ri-star-fill text-[#C4A35A] text-[10px]" />
            <span className="text-[11px] text-[#4A4A4A] font-medium">{product.rating}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-[11px] text-[#8A8A8A] mt-1.5 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Spice level */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-[10px] text-[#8A8A8A]">Spice:</span>
          {Array.from({ length: 5 }).map((_, i) => (
            <i
              key={i}
              className={`ri-fire-fill text-[10px] ${
                i < product.spiceLevel ? 'text-[#C25A3C]' : 'text-[#EBE5DD]'
              }`}
            />
          ))}
        </div>

        {/* Combo contents */}
        {product.isCombo && product.comboContents && (
          <div className="mt-2 px-2 py-1.5 bg-[#FDFBF7] rounded-lg border border-[#EBE5DD]">
            <p className="text-[10px] text-[#8A8A8A] leading-relaxed">
              <span className="font-semibold text-[#C25A3C]">Contains: </span>
              {product.comboContents}
            </p>
          </div>
        )}

        {/* Regular / Premium toggle */}
        {product.premiumPrices && (
          <div className="mt-2 flex bg-[#FDFBF7] rounded-lg border border-[#EBE5DD] p-0.5">
            <button
              onClick={() => setIsPremium(false)}
              className={`flex-1 py-1 text-[10px] font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                !isPremium
                  ? 'bg-[#C25A3C] text-white'
                  : 'text-[#8A8A8A] hover:text-[#1A1A1A]'
              }`}
            >
              Regular
            </button>
            <button
              onClick={() => setIsPremium(true)}
              className={`flex-1 py-1 text-[10px] font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                isPremium
                  ? 'bg-[#C25A3C] text-white'
                  : 'text-[#8A8A8A] hover:text-[#1A1A1A]'
              }`}
            >
              Premium
            </button>
          </div>
        )}

        {/* Weight selector (non-combo only) */}
        {!isCombo && (
          <div className="mt-3 flex gap-2 flex-wrap">
            {weights.map((w) => (
              <button
                key={w}
                onClick={() => setSelectedWeight(w)}
                className={`py-1.5 px-2 text-[11px] font-medium rounded-lg border transition-all duration-200 whitespace-nowrap ${
                  selectedWeight === w
                    ? 'bg-[#C25A3C] text-white border-[#C25A3C]'
                    : 'bg-white text-[#4A4A4A] border-[#EBE5DD] hover:border-[#C25A3C]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        )}

        {/* Price & Add to Cart */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <span className="text-lg font-bold text-[#1A1A1A]">₹{currentPrice}</span>
            {!isCombo && (
              <span className="text-[10px] text-[#8A8A8A] ml-1">{selectedWeight}</span>
            )}
            {isPremium && product.premiumPrices && (
              <span className="text-[9px] text-[#C25A3C] ml-1 font-medium">Premium</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
              added
                ? 'bg-[#2D8A3E] text-white'
                : 'bg-[#C25A3C] text-white hover:bg-[#A3482E]'
            }`}
          >
            {added ? (
              <span className="flex items-center gap-1">
                <i className="ri-check-line" />
                Added
              </span>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
