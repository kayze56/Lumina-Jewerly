import { Link } from 'react-router-dom';
import { categories } from '@/data/products';
import { ArrowUpRight } from 'lucide-react';

export function CategoriesSection() {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
            Категории
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em]">
            Найдите свое украшение
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group relative aspect-[3/4] overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-serif text-lg lg:text-xl tracking-[0.02em]">
                    {category.name}
                  </h3>
                  <div className="w-8 h-8 lg:w-10 lg:h-10 border border-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                  </div>
                </div>
                <p className="text-white/70 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Смотреть коллекцию
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
