import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { getBestsellers } from '@/data/products';

export function PopularProductsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bestsellers = getBestsellers();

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
    <section className="py-20 lg:py-28 bg-[#F2F0ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 lg:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Популярное
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em]">
              Хиты продаж
            </h2>
          </div>
          
          <div className="flex items-center gap-4 mt-6 sm:mt-0">
            {/* Navigation Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 lg:w-12 lg:h-12 border border-[#1A1A1A] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 lg:w-12 lg:h-12 border border-[#1A1A1A] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            
            {/* View All Link */}
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.15em] hover:text-[#C9A86C] transition-colors"
            >
              Все товары
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Products Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 lg:mx-0 lg:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bestsellers.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[260px] sm:w-[280px] lg:w-[300px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] hover:text-[#C9A86C] transition-colors"
          >
            Все товары
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
