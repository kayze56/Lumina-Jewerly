import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, MessageCircle } from 'lucide-react';

export function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[#F2F0ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
            Контакты
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-6">
            Свяжитесь с нами
          </h1>
          <p className="text-[#6B6B6B] leading-relaxed max-w-2xl mx-auto">
            Мы всегда рады помочь вам с выбором украшения или ответить на любые вопросы. 
            Свяжитесь с нами удобным для вас способом.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl mb-8">Контактная информация</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-[#E0E0E0] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Телефон</h3>
                    <p className="text-[#6B6B6B]">+7 (777) 123-45-67</p>
                    <p className="text-xs text-[#6B6B6B]">Ежедневно 10:00-20:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-[#E0E0E0] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p className="text-[#6B6B6B]">hello@lumina.kz</p>
                    <p className="text-xs text-[#6B6B6B]">Ответим в течение 24 часов</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-[#E0E0E0] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Адрес шоурума</h3>
                    <p className="text-[#6B6B6B]">Алматы, проспект Назарбаева, 50</p>
                    <p className="text-xs text-[#6B6B6B]">Бизнес-центр "Нурсултан", 3 этаж</p>
                    <p className="text-xs text-[#6B6B6B]">По предварительной записи</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-[#E0E0E0] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Часы работы</h3>
                    <p className="text-[#6B6B6B]">Пн-Вс: 10:00 - 20:00</p>
                    <p className="text-xs text-[#6B6B6B]">Шоурум работает по записи</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-medium mb-4">Мы в социальных сетях</h3>
                <div className="flex gap-3">
                  {[
                    { name: 'Instagram', icon: Instagram },
                    { name: 'WhatsApp', icon: MessageCircle },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href="#"
                      className="flex items-center gap-2 px-4 py-2 border border-[#E0E0E0] text-sm hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                    >
                      <social.icon className="w-4 h-4" />
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 lg:p-10 border border-[#E0E0E0]">
              <h2 className="font-serif text-2xl mb-6">Напишите нам</h2>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#C9A86C] text-white flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl mb-2">Рахмет!</h3>
                  <p className="text-[#6B6B6B]">Мы получили ваше сообщение и скоро свяжемся с вами.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] mb-2">
                      Ваше имя
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none transition-colors"
                      placeholder="Введите ваше имя"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] mb-2">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none transition-colors"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.1em] mb-2">
                      Сообщение
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-[#E0E0E0] focus:border-[#1A1A1A] focus:outline-none transition-colors resize-none"
                      placeholder="Расскажите, чем мы можем помочь..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#C9A86C] transition-colors"
                  >
                    Отправить сообщение
                  </button>

                  <p className="text-xs text-[#6B6B6B] text-center">
                    Нажимая кнопку, вы соглашаетесь с{' '}
                    <a href="#" className="underline hover:text-[#1A1A1A]">
                      политикой конфиденциальности
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-[#F2F0ED] flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-[#C9A86C] mx-auto mb-4" strokeWidth={1.5} />
          <p className="font-serif text-xl mb-2">Наш шоурум</p>
          <p className="text-[#6B6B6B]">Алматы, проспект Назарбаева, 50</p>
          <p className="text-sm text-[#6B6B6B] mt-1">Бизнес-центр "Нурсултан", 3 этаж</p>
        </div>
      </section>
    </main>
  );
}
