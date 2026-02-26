import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2D2D2D] text-white">
      <div className="w-full px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-serif text-2xl tracking-[0.15em] font-light inline-block mb-4"
            >
              LUMINA
            </Link>
            <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6">
              Украшения ручной работы из драгоценных металлов и камней. 
              Каждое изделие — это история любви и мастерства.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#555] flex items-center justify-center hover:border-[#C9A86C] hover:text-[#C9A86C] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@lumina.kz"
                className="w-10 h-10 border border-[#555] flex items-center justify-center hover:border-[#C9A86C] hover:text-[#C9A86C] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] mb-6">
              Навигация
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Главная' },
                { to: '/shop', label: 'Каталог' },
                { to: '/about', label: 'О бренде' },
                { to: '/delivery', label: 'Доставка и оплата' },
                { to: '/contacts', label: 'Контакты' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#A0A0A0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] mb-6">
              Категории
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/shop?category=rings', label: 'Кольца' },
                { to: '/shop?category=earrings', label: 'Серьги' },
                { to: '/shop?category=necklaces', label: 'Подвески' },
                { to: '/shop?category=bracelets', label: 'Браслеты' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#A0A0A0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] mb-6">
              Контакты
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C9A86C] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm">+7 (777) 123-45-67</p>
                  <p className="text-xs text-[#A0A0A0]">Ежедневно 10:00-20:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C9A86C] flex-shrink-0 mt-0.5" />
                <p className="text-sm">hello@lumina.kz</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A86C] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#A0A0A0]">
                  Алматы, проспект Назарбаева, 50
                  <br />
                  <span className="text-xs">Шоурум по предварительной записи</span>
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[#444] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#777]">
            © 2024 Lumina Jewelry. Все права защищены.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-xs text-[#777] hover:text-white transition-colors"
            >
              Политика конфиденциальности
            </Link>
            <Link
              to="/terms"
              className="text-xs text-[#777] hover:text-white transition-colors"
            >
              Условия использования
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
