import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Scale } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCompareStore } from '@/store/compareStore';
import { formatPrice } from '@/data/products';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export function ProductCard({ product, showQuickAdd = true }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleCompare, isInCompare, canAddMore } = useCompareStore();

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} добавлен в корзину`, {
      description: 'Перейдите в корзину для оформления заказа',
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!inWishlist) {
      toast.success(`${product.name} добавлен в избранное`);
    } else {
      toast.info(`${product.name} удален из избранного`);
    }
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCompare && !canAddMore()) {
      toast.error('Можно сравнивать не более 3 товаров');
      return;
    }
    toggleCompare(product);
    if (!inCompare) {
      toast.success(`${product.name} добавлен к сравнению`);
    } else {
      toast.info(`${product.name} удален из сравнения`);
    }
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-[#F2F0ED] overflow-hidden mb-4">
        {/* Primary Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered && product.images[1] ? 'opacity-0' : 'opacity-100'
          }`}
        />
        
        {/* Hover Image */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} - вид на модели`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-white text-xs uppercase tracking-[0.1em]">
              Новинка
            </span>
          )}
          {product.isBestseller && (
            <span className="px-3 py-1 bg-[#C9A86C] text-white text-xs uppercase tracking-[0.1em]">
              Хит
            </span>
          )}
          {product.hasEngraving && (
            <span className="px-3 py-1 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.1em]">
              Гравировка
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 lg:opacity-0'}`}>
          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 flex items-center justify-center transition-all duration-300 ${
              inWishlist
                ? 'bg-[#C9A86C] text-white'
                : 'bg-white/80 hover:bg-white text-[#1A1A1A]'
            }`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`}
            />
          </button>

          {/* Compare Button */}
          <button
            onClick={handleCompare}
            className={`w-9 h-9 flex items-center justify-center transition-all duration-300 ${
              inCompare
                ? 'bg-[#C9A86C] text-white'
                : 'bg-white/80 hover:bg-white text-[#1A1A1A]'
            }`}
            aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Button */}
        {showQuickAdd && (
          <button
            onClick={handleQuickAdd}
            className={`absolute bottom-0 left-0 right-0 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-transform duration-300 ${
              isHovered ? 'translate-y-0' : 'translate-y-full'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            В корзину
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="text-center">
        <h3 className="font-serif text-base mb-1 group-hover:text-[#C9A86C] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-[#6B6B6B]">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
