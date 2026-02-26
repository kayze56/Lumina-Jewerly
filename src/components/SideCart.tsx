import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Gift, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cartStore';
import { Link } from 'react-router-dom';
import { formatPrice } from '@/data/products';

export function SideCart() {
  const {
    items,
    isOpen,
    giftWrap,
    giftMessage,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    toggleGiftWrap,
    setGiftMessage,
    getTotalPrice,
    getGiftWrapPrice,
  } = useCartStore();

  const [showGiftMessage, setShowGiftMessage] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    toast.success('Заказ оформлен!', {
      description: 'Мы свяжемся с вами для подтверждения',
    });
    setCartOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      {/* Cart Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-[#F8F7F4] z-50 flex flex-col transform transition-transform duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E0E0E0]">
          <h2 className="font-serif text-xl tracking-[0.05em]">Корзина</h2>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 hover:bg-[#F2F0ED] transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-[#C9A86C] mb-4" />
              <p className="font-serif text-lg mb-2">Ваша корзина пуста</p>
              <p className="text-sm text-[#6B6B6B] mb-6">
                Добавьте украшения, которые вам понравились
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="px-8 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
              >
                Продолжить покупки
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4"
                >
                  {/* Image */}
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={() => setCartOpen(false)}
                    className="w-20 h-20 bg-white flex-shrink-0"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={() => setCartOpen(false)}
                      className="font-serif text-sm hover:text-[#C9A86C] transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    {item.size && (
                      <p className="text-xs text-[#6B6B6B] mt-0.5">
                        Размер: {item.size}
                      </p>
                    )}
                    {item.engraving && (
                      <p className="text-xs text-[#C9A86C] mt-0.5">
                        Гравировка: {item.engraving}
                      </p>
                    )}
                    <p className="text-sm text-[#6B6B6B] mt-1">
                      {formatPrice(item.product.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1,
                            item.size
                          )
                        }
                        className="w-6 h-6 border border-[#E0E0E0] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1,
                            item.size
                          )
                        }
                        className="w-6 h-6 border border-[#E0E0E0] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() =>
                      removeFromCart(item.product.id, item.size)
                    }
                    className="p-1 text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors"
                    aria-label="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {/* Gift Options */}
              <div className="pt-6 border-t border-[#E0E0E0]">
                {/* Gift Wrap */}
                <label className="flex items-center gap-3 p-4 bg-white border border-[#E0E0E0] cursor-pointer hover:border-[#C9A86C] transition-colors">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={toggleGiftWrap}
                    className="w-4 h-4 accent-[#C9A86C]"
                  />
                  <Gift className="w-5 h-5 text-[#C9A86C]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Подарочная упаковка</p>
                    <p className="text-xs text-[#6B6B6B]">+ {formatPrice(5000)}</p>
                  </div>
                </label>

                {/* Gift Message */}
                {giftWrap && (
                  <div className="mt-3 p-4 bg-white border border-[#E0E0E0]">
                    <button
                      onClick={() => setShowGiftMessage(!showGiftMessage)}
                      className="flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#1A1A1A]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      {giftMessage ? 'Изменить поздравление' : 'Добавить поздравление'}
                    </button>
                    {showGiftMessage && (
                      <textarea
                        value={giftMessage}
                        onChange={(e) => setGiftMessage(e.target.value)}
                        placeholder="Ваше поздравление..."
                        rows={3}
                        className="w-full mt-3 px-3 py-2 border border-[#E0E0E0] text-sm focus:border-[#1A1A1A] focus:outline-none resize-none"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E0E0E0] bg-white">
            {/* Subtotal */}
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-[#6B6B6B]">Товары</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            
            {/* Gift Wrap */}
            {giftWrap && (
              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="text-[#6B6B6B]">Подарочная упаковка</span>
                <span>{formatPrice(getGiftWrapPrice())}</span>
              </div>
            )}

            {/* Total */}
            <div className="flex justify-between items-center mb-4 pt-2 border-t border-[#F2F0ED]">
              <span className="text-sm uppercase tracking-[0.1em]">Итого</span>
              <span className="font-serif text-xl">
                {formatPrice(getTotalPrice())}
              </span>
            </div>

            <p className="text-xs text-[#6B6B6B] mb-4">
              Доставка рассчитывается при оформлении заказа
            </p>
            <button 
              onClick={handleCheckout}
              className="w-full py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
            >
              Оформить заказ
            </button>
            <button
              onClick={() => setCartOpen(false)}
              className="w-full py-3 mt-2 text-xs uppercase tracking-[0.15em] text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors"
            >
              Продолжить покупки
            </button>
          </div>
        )}
      </div>
    </>
  );
}
