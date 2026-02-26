import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore';

export function RecentlyViewed() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { items } = useRecentlyViewedStore();

  if (items.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 lg:py-20 bg-white border-t border-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#C9A86C]" />
            <h2 className="font-serif text-2xl lg:text-3xl">
              Вы недавно смотрели
            </h2>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 lg:mx-0 lg:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[200px] sm:w-[220px] lg:w-[240px]"
            >
              <ProductCard product={product} showQuickAdd={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
