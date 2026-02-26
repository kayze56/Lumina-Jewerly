import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { products, formatPrice } from '@/data/products';
import type { SortOption, FilterState } from '@/types';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const categoryParam = searchParams.get('category');
  
  const [filters, setFilters] = useState<FilterState>({
    category: categoryParam ? [categoryParam] : [],
    material: [],
    gemstone: [],
    priceRange: [0, 500000],
  });
  
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Update filters when URL param changes
  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({
        ...prev,
        category: [categoryParam],
      }));
    }
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply filters
    if (filters.category.length > 0) {
      result = result.filter((p) => filters.category.includes(p.category));
    }
    if (filters.material.length > 0) {
      result = result.filter((p) => filters.material.includes(p.material));
    }
    if (filters.gemstone.length > 0) {
      result = result.filter((p) => p.gemstone && filters.gemstone.includes(p.gemstone));
    }
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popular':
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return result;
  }, [filters, sortBy]);

  const toggleFilter = (type: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const current = prev[type] as string[];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      material: [],
      gemstone: [],
      priceRange: [0, 500000],
    });
    setSearchParams({});
  };

  const hasActiveFilters =
    filters.category.length > 0 ||
    filters.material.length > 0 ||
    filters.gemstone.length > 0 ||
    filters.priceRange[1] < 500000;

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-4">
            Каталог
          </h1>
          <p className="text-[#6B6B6B]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'товар' : filteredProducts.length < 5 ? 'товара' : 'товаров'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          {/* Filter Button */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2 border transition-colors ${
              isFilterOpen || hasActiveFilters
                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                : 'border-[#E0E0E0] hover:border-[#1A1A1A]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.1em]">Фильтры</span>
            {hasActiveFilters && (
              <span className="ml-1 w-5 h-5 bg-[#C9A86C] text-white text-[10px] flex items-center justify-center">
                {filters.category.length + filters.material.length + filters.gemstone.length}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none w-full sm:w-auto px-4 py-2 pr-10 border border-[#E0E0E0] bg-white text-sm focus:border-[#1A1A1A] focus:outline-none cursor-pointer"
            >
              <option value="newest">Сначала новые</option>
              <option value="popular">Популярные</option>
              <option value="price-asc">Цена: по возрастанию</option>
              <option value="price-desc">Цена: по убыванию</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
          </div>
        </div>

        {/* Filters Panel */}
        {isFilterOpen && (
          <div className="mb-8 p-6 bg-white border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-lg">Фильтры</h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-[#6B6B6B] hover:text-[#1A1A1A] flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  Сбросить все
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category Filter */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] mb-3">
                  Категория
                </h4>
                <div className="space-y-2">
                  {[
                    { value: 'rings', label: 'Кольца' },
                    { value: 'earrings', label: 'Серьги' },
                    { value: 'necklaces', label: 'Подвески' },
                    { value: 'bracelets', label: 'Браслеты' },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.category.includes(option.value)}
                        onChange={() => toggleFilter('category', option.value)}
                        className="w-4 h-4 border border-[#E0E0E0] rounded-none focus:ring-0 focus:border-[#1A1A1A]"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] mb-3">
                  Металл
                </h4>
                <div className="space-y-2">
                  {[
                    { value: 'gold', label: 'Желтое золото' },
                    { value: 'rose-gold', label: 'Розовое золото' },
                    { value: 'silver', label: 'Серебро' },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.material.includes(option.value)}
                        onChange={() => toggleFilter('material', option.value)}
                        className="w-4 h-4 border border-[#E0E0E0] rounded-none focus:ring-0 focus:border-[#1A1A1A]"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Gemstone Filter */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] mb-3">
                  Камень
                </h4>
                <div className="space-y-2">
                  {[
                    { value: 'diamond', label: 'Бриллиант' },
                    { value: 'pearl', label: 'Жемчуг' },
                    { value: 'morganite', label: 'Морганит' },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.gemstone.includes(option.value)}
                        onChange={() => toggleFilter('gemstone', option.value)}
                        className="w-4 h-4 border border-[#E0E0E0] rounded-none focus:ring-0 focus:border-[#1A1A1A]"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.15em] mb-3">
                  Цена
                </h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="500000"
                    step="10000"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [0, parseInt(e.target.value)],
                      }))
                    }
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-[#6B6B6B]">
                    <span>0 ₸</span>
                    <span>до {formatPrice(filters.priceRange[1])}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.category.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1 px-3 py-1 bg-[#F2F0ED] text-xs"
              >
                {cat === 'rings' && 'Кольца'}
                {cat === 'earrings' && 'Серьги'}
                {cat === 'necklaces' && 'Подвески'}
                {cat === 'bracelets' && 'Браслеты'}
                <button
                  onClick={() => toggleFilter('category', cat)}
                  className="ml-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {filters.material.map((mat) => (
              <span
                key={mat}
                className="inline-flex items-center gap-1 px-3 py-1 bg-[#F2F0ED] text-xs"
              >
                {mat === 'gold' && 'Желтое золото'}
                {mat === 'rose-gold' && 'Розовое золото'}
                {mat === 'silver' && 'Серебро'}
                <button
                  onClick={() => toggleFilter('material', mat)}
                  className="ml-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="font-serif text-xl mb-2">Товары не найдены</p>
            <p className="text-[#6B6B6B] mb-6">
              Попробуйте изменить параметры фильтров
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
