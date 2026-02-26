import { Link } from 'react-router-dom';
import { X, Scale, ShoppingBag, Check } from 'lucide-react';
import { useCompareStore } from '@/store/compareStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/data/products';

export function Compare() {
  const { items, removeFromCompare, clearCompare } = useCompareStore();
  const { addToCart } = useCartStore();

  if (items.length === 0) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <Scale className="w-16 h-16 text-[#E0E0E0] mx-auto mb-6" strokeWidth={1.5} />
          <h1 className="font-serif text-2xl mb-3">Нет товаров для сравнения</h1>
          <p className="text-[#6B6B6B] mb-6">
            Добавьте товары в список сравнения, чтобы увидеть их характеристики
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Перейти в каталог
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-12">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-2">
              Сравнение товаров
            </h1>
            <p className="text-[#6B6B6B]">
              {items.length} {items.length === 1 ? 'товар' : items.length < 5 ? 'товара' : 'товаров'}
            </p>
          </div>
          
          <button
            onClick={clearCompare}
            className="text-sm text-[#6B6B6B] hover:text-[#1A1A1A] flex items-center gap-2 self-start sm:self-auto"
          >
            <X className="w-4 h-4" />
            Очистить список
          </button>
        </div>

        {/* Compare Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left p-4 border-b border-[#E0E0E0] w-48">Характеристика</th>
                {items.map((product) => (
                  <th key={product.id} className="p-4 border-b border-[#E0E0E0] min-w-[200px]">
                    <div className="relative">
                      <button
                        onClick={() => removeFromCompare(product.id)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-[#F2F0ED] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <Link to={`/product/${product.id}`}>
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-32 h-32 object-cover mx-auto mb-3"
                        />
                        <h3 className="font-serif text-lg hover:text-[#C9A86C] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Price */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Цена</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    <span className="font-medium">{formatPrice(product.price)}</span>
                  </td>
                ))}
              </tr>
              
              {/* Category */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Категория</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    {product.category === 'rings' && 'Кольца'}
                    {product.category === 'earrings' && 'Серьги'}
                    {product.category === 'necklaces' && 'Подвески'}
                    {product.category === 'bracelets' && 'Браслеты'}
                  </td>
                ))}
              </tr>
              
              {/* Metal */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Металл</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    {product.details.metal}
                  </td>
                ))}
              </tr>
              
              {/* Weight */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Вес</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    {product.details.weight}
                  </td>
                ))}
              </tr>
              
              {/* Gemstone */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Камень</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    {product.details.gemstone || '-'}
                  </td>
                ))}
              </tr>
              
              {/* Engraving */}
              <tr>
                <td className="p-4 border-b border-[#F2F0ED] text-[#6B6B6B]">Гравировка</td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 border-b border-[#F2F0ED] text-center">
                    {product.hasEngraving ? (
                      <Check className="w-5 h-5 text-[#C9A86C] mx-auto" />
                    ) : (
                      '-'
                    )}
                  </td>
                ))}
              </tr>
              
              {/* Actions */}
              <tr>
                <td className="p-4"></td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 text-center">
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
                    >
                      В корзину
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
