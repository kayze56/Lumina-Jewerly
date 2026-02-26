import { Gem, Truck, Shield, HandHeart } from 'lucide-react';

const benefits = [
  {
    icon: HandHeart,
    title: 'Ручная работа',
    description: 'Каждое украшение создается мастерами с любовью и вниманием к деталям',
  },
  {
    icon: Shield,
    title: 'Гипоаллергенные материалы',
    description: 'Используем только сертифицированные драгоценные металлы и камни',
  },
  {
    icon: Truck,
    title: 'Бесплатная доставка',
    description: 'При заказе от 30 000 ₽ доставка по России бесплатно',
  },
  {
    icon: Gem,
    title: 'Пожизненная гарантия',
    description: 'Предоставляем гарантию на все изделия и бесплатное обслуживание',
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 mb-5 border border-[#E0E0E0] group-hover:border-[#C9A86C] group-hover:bg-[#C9A86C] transition-all duration-300">
                <benefit.icon className="w-6 h-6 text-[#C9A86C] group-hover:text-white transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg mb-2">{benefit.title}</h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
