import { Link } from 'react-router-dom';
import { Heart, ArrowRight, ShoppingBag } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useWishlistStore } from '@/store/wishlistStore';
import { products } from '@/data/products';

export function Wishlist() {
  const { items, clearWishlist } = useWishlistStore();

  // Get recommended products (not in wishlist)
  const recommendedProducts = products
    .filter((p) => !items.some((item) => item.id === p.id))
    .slice(0, 4);

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-12">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-2">
              Избранное
            </h1>
            <p className="text-[#6B6B6B]">
              {items.length} {items.length === 1 ? 'товар' : items.length < 5 ? 'товара' : 'товаров'}
            </p>
          </div>
          
          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-sm text-[#6B6B6B] hover:text-[#1A1A1A] flex items-center gap-2 self-start sm:self-auto"
            >
              <Heart className="w-4 h-4" />
              Очистить список
            </button>
          )}
        </div>

        {/* Wishlist Items */}
        {items.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 lg:py-24 mb-16">
            <Heart className="w-16 h-16 text-[#E0E0E0] mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl mb-3">Ваш список избранного пуст</h2>
            <p className="text-[#6B6B6B] mb-8 max-w-md mx-auto">
              Добавляйте понравившиеся украшения в избранное, чтобы не потерять их
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Перейти в каталог
            </Link>
          </div>
        )}

        {/* Recommended Products */}
        {recommendedProducts.length > 0 && (
          <div className="border-t border-[#E0E0E0] pt-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl lg:text-3xl">
                Вам может понравиться
              </h2>
              <Link
                to="/shop"
                className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.15em] hover:text-[#C9A86C] transition-colors"
              >
                Все товары
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
