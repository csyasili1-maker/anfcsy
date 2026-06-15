import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateCount, totalItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');

  const generateWhatsAppMessage = () => {
    const lines = items.map(
      (i) => `• ${i.name} - ${i.quantity} x${i.count} = ₹${i.price * i.count}`
    );
    return `Hi! I want to order from Andhra's Native Flavours:\n\n${lines.join('\n')}\n\n*Total: ₹${totalPrice}*\n\nPlease confirm my order.`;
  };

  const saveOrder = async () => {
    if (!user) {
      navigate('/auth?mode=login');
      return { ok: false };
    }

    const { error } = await supabase.from('orders').insert({
      user_id: user.id,
      customer_name: user.name,
      customer_email: user.email,
      customer_phone: user.phone || null,
      items,
      total_items: totalItems,
      total_price: totalPrice,
      status: 'pending',
    });

    if (error) {
      setOrderError(error.message);
      return { ok: false };
    }

    return { ok: true };
  };

  const handleWhatsAppOrder = async () => {
    setOrderError('');
    setSavingOrder(true);
    const result = await saveOrder();
    setSavingOrder(false);

    if (!result.ok) return;

    const msg = encodeURIComponent(generateWhatsAppMessage());
    window.open(`https://wa.me/916303006765?text=${msg}`, '_blank');
    clearCart();
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-[90]"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[95] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EBE5DD]">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 flex items-center justify-center bg-[#FDF2ED] rounded-lg">
              <i className="ri-shopping-bag-3-line text-[#C25A3C]" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#1A1A1A]">Your Cart</h2>
              <p className="text-[11px] text-[#8A8A8A]">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#FDFBF7] transition-colors"
          >
            <i className="ri-close-line text-[#4A4A4A]" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <span className="w-14 h-14 flex items-center justify-center bg-[#FDFBF7] rounded-full mb-3">
                <i className="ri-shopping-bag-3-line text-2xl text-[#D5CEC4]" />
              </span>
              <p className="text-sm text-[#4A4A4A] font-medium">Your cart is empty</p>
              <p className="text-[11px] text-[#8A8A8A] mt-1">Add some pickles to get started</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.quantity}`}
                className="flex gap-3 p-3 bg-[#FDFBF7] rounded-xl border border-[#EBE5DD]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover shrink-0"
                  loading="lazy"
                  width={56}
                  height={56}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-[#1A1A1A] truncate">{item.name}</h4>
                  <p className="text-[10px] text-[#8A8A8A] mt-0.5">{item.quantity}</p>
                  <div className="flex items-center justify-between mt-2">
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCount(item.productId, item.quantity, item.count - 1)}
                        className="w-6 h-6 flex items-center justify-center bg-white rounded-md border border-[#EBE5DD] text-[#4A4A4A] hover:border-[#C25A3C] transition-colors"
                      >
                        <i className="ri-subtract-line text-[10px]" />
                      </button>
                      <span className="text-xs font-semibold text-[#1A1A1A] w-4 text-center">
                        {item.count}
                      </span>
                      <button
                        onClick={() => updateCount(item.productId, item.quantity, item.count + 1)}
                        className="w-6 h-6 flex items-center justify-center bg-white rounded-md border border-[#EBE5DD] text-[#4A4A4A] hover:border-[#C25A3C] transition-colors"
                      >
                        <i className="ri-add-line text-[10px]" />
                      </button>
                    </div>
                    {/* Price */}
                    <span className="text-xs font-bold text-[#1A1A1A]">
                      ₹{item.price * item.count}
                    </span>
                  </div>
                </div>
                {/* Remove */}
                <button
                  onClick={() => removeItem(item.productId, item.quantity)}
                  className="w-6 h-6 flex items-center justify-center shrink-0 text-[#A8A8A8] hover:text-[#C25A3C] transition-colors"
                >
                  <i className="ri-delete-bin-line text-xs" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-[#EBE5DD] space-y-3">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#4A4A4A]">Total</span>
              <span className="text-lg font-bold text-[#1A1A1A]">₹{totalPrice}</span>
            </div>

            {/* Order buttons */}
            <button
              onClick={handleWhatsAppOrder}
              disabled={savingOrder}
              className="w-full py-3 bg-[#25D366] text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1faa52] transition-colors"
            >
              <i className="ri-whatsapp-line" />
              {savingOrder ? 'Saving Order...' : user ? 'Save & Order on WhatsApp' : 'Login to Checkout'}
            </button>

            {orderError && (
              <p className="text-[11px] text-red-600 leading-relaxed">
                Order save failed: {orderError}
              </p>
            )}

            <button
              onClick={clearCart}
              className="w-full py-2 text-[11px] text-[#A8A8A8] hover:text-[#C25A3C] transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
