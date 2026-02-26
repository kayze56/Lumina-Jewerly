import { Truck, CreditCard, RefreshCw, ShieldCheck, Package, Clock } from 'lucide-react';

const deliveryMethods = [
  {
    icon: Truck,
    title: 'Курьерская доставка',
    description: 'Доставка курьером по Алматы и Астане в течение 1-2 рабочих дней.',
    price: '2 500 ₸',
    freeFrom: 'Бесплатно от 150 000 ₸',
  },
  {
    icon: Package,
    title: 'СДЭК',
    description: 'Доставка в пункты выдачи или курьером по всему Казахстану.',
    price: '2 000 ₸',
    freeFrom: 'Бесплатно от 150 000 ₸',
  },
  {
    icon: Package,
    title: 'Казпочта',
    description: 'Доставка в отделения Казпочты по всему Казахстану.',
    price: '1 500 ₸',
    freeFrom: 'Бесплатно от 150 000 ₸',
  },
];

const paymentMethods = [
  {
    icon: CreditCard,
    title: 'Банковская карта',
    description: 'Оплата картами Visa, Mastercard, Halyk Bank через защищенное соединение.',
  },
  {
    icon: ShieldCheck,
    title: 'Kaspi Pay',
    description: 'Быстрая оплата через приложение Kaspi Gold.',
  },
  {
    icon: ShieldCheck,
    title: 'Наличными при получении',
    description: 'Оплата наличными курьеру или в пункте выдачи при получении заказа.',
  },
];

export function Delivery() {
  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[#F2F0ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
            Доставка и оплата
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-6">
            Удобная доставка и безопасная оплата
          </h1>
          <p className="text-[#6B6B6B] leading-relaxed max-w-2xl mx-auto">
            Мы делаем все возможное, чтобы ваш заказ был доставлен быстро и безопасно. 
            Выберите удобный способ доставки и оплаты.
          </p>
        </div>
      </section>

      {/* Delivery Methods */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Способы доставки
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em]">
              Как получить заказ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {deliveryMethods.map((method, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 border border-[#E0E0E0] hover:border-[#C9A86C] transition-colors"
              >
                <method.icon
                  className="w-10 h-10 text-[#C9A86C] mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="font-serif text-xl mb-2">{method.title}</h3>
                <p className="text-sm text-[#6B6B6B] mb-4 leading-relaxed">
                  {method.description}
                </p>
                <div className="pt-4 border-t border-[#F2F0ED]">
                  <p className="text-sm">
                    <span className="text-[#6B6B6B]">Стоимость:</span>{' '}
                    <span className="font-medium">{method.price}</span>
                  </p>
                  <p className="text-sm text-[#C9A86C]">{method.freeFrom}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Способы оплаты
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em]">
              Как оплатить заказ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {paymentMethods.map((method, index) => (
              <div
                key={index}
                className="p-6 lg:p-8 border border-[#E0E0E0] hover:border-[#C9A86C] transition-colors"
              >
                <method.icon
                  className="w-10 h-10 text-[#C9A86C] mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="font-serif text-xl mb-2">{method.title}</h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Packaging */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 mb-4 border border-[#E0E0E0]">
                <Package className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg mb-2">Подарочная упаковка</h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Каждое украшение поставляется в элегантной подарочной коробке. 
                Вы можете добавить персональную открытку с вашим посланием.
              </p>
            </div>

            {/* Processing Time */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 mb-4 border border-[#E0E0E0]">
                <Clock className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg mb-2">Срок обработки</h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Заказы обрабатываются в течение 1-2 рабочих дней. 
                После отправки вы получите трек-номер для отслеживания.
              </p>
            </div>

            {/* Returns */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-12 h-12 mb-4 border border-[#E0E0E0]">
                <RefreshCw className="w-5 h-5 text-[#C9A86C]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg mb-2">Возврат и обмен</h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Вы можете вернуть или обменять украшение в течение 14 дней 
                при сохранении товарного вида и оригинальной упаковки.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-[#F2F0ED]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Частые вопросы
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-[0.02em]">
              Ответы на популярные вопросы
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Как отследить мой заказ?',
                answer: 'После отправки заказа мы пришлем вам SMS и email с трек-номером. Вы можете использовать его на сайте транспортной компании для отслеживания.',
              },
              {
                question: 'Можно ли изменить адрес доставки?',
                answer: 'Да, вы можете изменить адрес до момента отправки заказа. Свяжитесь с нами по телефону или WhatsApp.',
              },
              {
                question: 'Что делать, если украшение не подошло?',
                answer: 'Вы можете вернуть или обменять украшение в течение 14 дней. Убедитесь, что изделие сохранило товарный вид.',
              },
              {
                question: 'Есть ли рассрочка?',
                answer: 'Да, мы предлагаем рассрочку через Kaspi на 3, 6 или 12 месяцев без переплаты.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6">
                <h3 className="font-medium mb-2">{faq.question}</h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
