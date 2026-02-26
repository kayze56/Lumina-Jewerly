import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, Scale } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCompareStore } from '@/store/compareStore';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  
  const { toggleCart, getTotalItems } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { items: compareItems } = useCompareStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Главная' },
    { to: '/shop', label: 'Каталог' },
    { to: '/about', label: 'О бренде' },
    { to: '/delivery', label: 'Доставка' },
    { to: '/contacts', label: 'Контакты' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F7F4]/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="font-serif text-xl lg:text-2xl tracking-[0.15em] font-light"
          >
            LUMINA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs uppercase tracking-[0.15em] transition-colors hover:text-[#C9A86C] ${
                  location.pathname === link.to
                    ? 'text-[#C9A86C]'
                    : 'text-[#1A1A1A]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3 lg:space-x-4">
            <button
              className="p-2"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <Link
              to="/compare"
              className="hidden sm:block p-2 relative"
              aria-label="Compare"
            >
              <Scale className="w-5 h-5" />
              {compareItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#C9A86C] text-white text-[10px] flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
            </Link>
            
            <Link
              to="/wishlist"
              className="hidden sm:block p-2 relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#1A1A1A] text-white text-[10px] flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            
            <button
              className="p-2 relative"
              onClick={toggleCart}
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#1A1A1A] text-white text-[10px] flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#F8F7F4] border-b border-[#E0E0E0] p-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Поиск по названию или артикулу..."
                className="w-full px-4 py-3 pr-12 bg-white border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none text-sm"
                autoFocus
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6B6B]" />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F8F7F4] border-b border-[#E0E0E0]">
          <nav className="flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-6 py-3 text-sm uppercase tracking-[0.1em] hover:bg-[#F2F0ED] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/compare"
              className="px-6 py-3 text-sm uppercase tracking-[0.1em] hover:bg-[#F2F0ED] transition-colors flex items-center gap-2"
            >
              <Scale className="w-4 h-4" />
              Сравнение ({compareItems.length})
            </Link>
            <Link
              to="/wishlist"
              className="px-6 py-3 text-sm uppercase tracking-[0.1em] hover:bg-[#F2F0ED] transition-colors flex items-center gap-2"
            >
              <Heart className="w-4 h-4" />
              Избранное ({wishlistItems.length})
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
