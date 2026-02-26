import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Lumina Jewelry Collection"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F8F7F4]/90" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#1A1A1A]/80 mb-4 animate-fade-in">
          Новая коллекция 2024
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.02em] mb-6 animate-fade-in-up">
          Вечная элегантность
        </h1>
        <p className="text-base sm:text-lg text-[#6B6B6B] max-w-xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-100">
          Украшения ручной работы из драгоценных металлов и камней. 
          Каждое изделие — это история любви и мастерства.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
          <Link
            to="/shop"
            className="group px-10 py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] flex items-center gap-3 hover:bg-[#C9A86C] transition-all duration-300"
          >
            В каталог
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/about"
            className="px-10 py-4 border border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-[0.15em] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
          >
            О бренде
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#1A1A1A]/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-[#1A1A1A]/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
