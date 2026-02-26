import { Instagram } from 'lucide-react';

const instagramImages = [
  '/images/instagram-1.jpg',
  '/images/instagram-2.jpg',
  '/images/instagram-3.jpg',
  '/images/instagram-4.jpg',
  '/images/product-necklace-2.jpg',
  '/images/product-bracelet-2.jpg',
];

export function InstagramSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-10 lg:mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
            @lumina_jewelry
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-4">
            Следите за нами в Instagram
          </h2>
          <p className="text-[#6B6B6B] max-w-lg mx-auto">
            Вдохновляйтесь нашими украшениями и делитесь своими образами с хэштегом #lumina_jewelry
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
          {instagramImages.map((image, index) => (
            <a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-[#F2F0ED]"
            >
              <img
                src={image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </a>
          ))}
        </div>

        {/* Follow Button */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-[0.15em] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
          >
            <Instagram className="w-5 h-5" />
            Подписаться
          </a>
        </div>
      </div>
    </section>
  );
}
