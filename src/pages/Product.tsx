import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, Check, ArrowRight, Scale, Edit3 } from 'lucide-react';
import { getProductById, products, formatPrice } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCompareStore } from '@/store/compareStore';
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore';

export function Product() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [engraving, setEngraving] = useState('');
  const [showEngraving, setShowEngraving] = useState(false);
  
  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { toggleCompare, isInCompare, canAddMore } = useCompareStore();
  const { addToRecentlyViewed } = useRecentlyViewedStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(0);
    setSelectedSize('');
    setQuantity(1);
    setEngraving('');
    setShowEngraving(false);
  }, [id]);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
    }
  }, [product, addToRecentlyViewed]);

  if (!product) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl mb-4">Товар не найден</h1>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-[#C9A86C] hover:underline"
          >
            <ChevronLeft className="w-4 h-4" />
            Вернуться в каталог
          </Link>
        </div>
      </main>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  // Get related products (same category, excluding current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Get complementary products (different category)
  const complementaryProducts = products
    .filter((p) => p.category !== product.category)
    .slice(0, 2);

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    addToCart(product, quantity, selectedSize || undefined, engraving || undefined);
  };

  const handleCompare = () => {
    if (!inCompare && !canAddMore()) {
      alert('Можно сравнивать не более 3 товаров');
      return;
    }
    toggleCompare(product);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4">
        <nav className="flex items-center gap-2 text-sm text-[#6B6B6B]">
          <Link to="/" className="hover:text-[#1A1A1A]">Главная</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#1A1A1A]">Каталог</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="relative aspect-square bg-[#F2F0ED] mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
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
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 bg-[#F2F0ED] flex-shrink-0 border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-[#1A1A1A]'
                        : 'border-transparent hover:border-[#E0E0E0]'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-4">
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl mb-3">
              {product.name}
            </h1>
            <p className="text-xl lg:text-2xl text-[#6B6B6B] mb-6">
              {formatPrice(product.price)}
            </p>

            <p className="text-[#6B6B6B] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-[0.15em]">
                    Размер
                  </span>
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="text-xs text-[#C9A86C] hover:underline"
                  >
                    Таблица размеров
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border text-sm transition-colors ${
                        selectedSize === size
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-[#E0E0E0] hover:border-[#1A1A1A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Engraving Option */}
            {product.hasEngraving && (
              <div className="mb-6">
                <button
                  onClick={() => setShowEngraving(!showEngraving)}
                  className="flex items-center gap-2 text-sm text-[#C9A86C] hover:text-[#1A1A1A] transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  {engraving ? 'Изменить гравировку' : 'Добавить гравировку (бесплатно)'}
                </button>
                {showEngraving && (
                  <div className="mt-3">
                    <input
                      type="text"
                      value={engraving}
                      onChange={(e) => setEngraving(e.target.value.slice(0, 20))}
                      placeholder="Введите текст (до 20 символов)"
                      className="w-full px-4 py-3 border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none text-sm"
                    />
                    <p className="text-xs text-[#6B6B6B] mt-1">
                      {engraving.length}/20 символов
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-xs uppercase tracking-[0.15em] block mb-3">
                Количество
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-[#E0E0E0] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
                >
                  -
                </button>
                <span className="w-10 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-[#E0E0E0] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-3 hover:bg-[#C9A86C] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                В корзину
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 h-14 border flex items-center justify-center transition-colors ${
                  inWishlist
                    ? 'border-[#C9A86C] bg-[#C9A86C] text-white'
                    : 'border-[#E0E0E0] hover:border-[#1A1A1A]'
                }`}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleCompare}
                className={`w-14 h-14 border flex items-center justify-center transition-colors ${
                  inCompare
                    ? 'border-[#C9A86C] bg-[#C9A86C] text-white'
                    : 'border-[#E0E0E0] hover:border-[#1A1A1A]'
                }`}
                aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
              >
                <Scale className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-4 mb-8 text-xs text-[#6B6B6B]">
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-[#C9A86C]" />
                В наличии
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-[#C9A86C]" />
                Бесплатная доставка от 150 000 ₸
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-[#C9A86C]" />
                Подарочная упаковка
              </span>
              {product.hasEngraving && (
                <span className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-[#C9A86C]" />
                  Бесплатная гравировка
                </span>
              )}
            </div>

            {/* Details */}
            <div className="border-t border-[#E0E0E0] pt-6">
              <h3 className="font-serif text-lg mb-4">Характеристики</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b border-[#F2F0ED]">
                  <dt className="text-[#6B6B6B]">Металл</dt>
                  <dd>{product.details.metal}</dd>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F2F0ED]">
                  <dt className="text-[#6B6B6B]">Вес</dt>
                  <dd>{product.details.weight}</dd>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F2F0ED]">
                  <dt className="text-[#6B6B6B]">Размеры</dt>
                  <dd>{product.details.dimensions}</dd>
                </div>
                {product.details.gemstone && (
                  <div className="flex justify-between py-1 border-b border-[#F2F0ED]">
                    <dt className="text-[#6B6B6B]">Камень</dt>
                    <dd>{product.details.gemstone}</dd>
                  </div>
                )}
                {product.details.carat && (
                  <div className="flex justify-between py-1 border-b border-[#F2F0ED]">
                    <dt className="text-[#6B6B6B]">Каратность</dt>
                    <dd>{product.details.carat}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>

        {/* Complementary Products */}
        {complementaryProducts.length > 0 && (
          <div className="mt-16 lg:mt-24 pt-12 border-t border-[#E0E0E0]">
            <h2 className="font-serif text-2xl lg:text-3xl mb-8">
              С чем сочетается
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {complementaryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 lg:mt-24 pt-12 border-t border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl lg:text-3xl">
                Похожие товары
              </h2>
              <Link
                to={`/shop?category=${product.category}`}
                className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.15em] hover:text-[#C9A86C] transition-colors"
              >
                Смотреть все
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="bg-white max-w-lg w-full p-6 lg:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl">Таблица размеров колец</h3>
              <button
                onClick={() => setShowSizeGuide(false)}
                className="p-2 hover:bg-[#F2F0ED] transition-colors"
              >
                <span className="sr-only">Close</span>
                ×
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-2 pr-4">Размер</th>
                    <th className="text-left py-2 pr-4">Диаметр (мм)</th>
                    <th className="text-left py-2">Обхват (мм)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: '16', diameter: '15.9', circumference: '50' },
                    { size: '16.5', diameter: '16.3', circumference: '51.2' },
                    { size: '17', diameter: '16.7', circumference: '52.5' },
                    { size: '17.5', diameter: '17.1', circumference: '53.7' },
                    { size: '18', diameter: '17.5', circumference: '55' },
                    { size: '18.5', diameter: '17.9', circumference: '56.2' },
                    { size: '19', diameter: '18.3', circumference: '57.5' },
                  ].map((row) => (
                    <tr key={row.size} className="border-b border-[#F2F0ED]">
                      <td className="py-2 pr-4">{row.size}</td>
                      <td className="py-2 pr-4">{row.diameter}</td>
                      <td className="py-2">{row.circumference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-[#F2F0ED] text-sm">
              <p className="font-medium mb-2">Как определить размер:</p>
              <ol className="list-decimal list-inside space-y-1 text-[#6B6B6B]">
                <li>Измерьте диаметр существующего кольца</li>
                <li>Или оберните нить вокруг пальца и измерьте длину</li>
                <li>Сверьтесь с таблицей выше</li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
