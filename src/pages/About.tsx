import { Award, Users, Sparkles } from 'lucide-react';

const values = [
  {
    icon: Sparkles,
    title: 'Качество',
    description: 'Мы используем только сертифицированные драгоценные металлы и камни от проверенных поставщиков.',
  },
  {
    icon: Users,
    title: 'Мастерство',
    description: 'Наши ювелиры имеют более 20 лет опыта и создают каждое изделие с любовью к деталям.',
  },
  {
    icon: Award,
    title: 'Уникальность',
    description: 'Каждое украшение создается вручную, что делает его по-настоящему уникальным.',
  },
];

export function About() {
  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-[#F2F0ED]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
            О бренде
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.02em] mb-6">
            Lumina Jewelry
          </h1>
          <p className="text-lg text-[#6B6B6B] leading-relaxed max-w-2xl mx-auto">
            Мы создаем украшения, которые становятся частью вашей истории. 
            С 2014 года мы воплощаем в жизнь элегантность и утонченность 
            через каждое изделие ручной работы.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <img
                src="/images/category-rings.jpg"
                alt="Lumina Jewelry Workshop"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
                Наша история
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em] mb-6">
                От мечты к реальности
              </h2>
              <div className="space-y-4 text-[#6B6B6B] leading-relaxed">
                <p>
                  Lumina Jewelry была основана в 2014 году ювелиром-мастером Анной Луминой 
                  в Алматы. Начиная с небольшой мастерской в центре города, мы выросли в бренд, 
                  который ценят ценители качественных украшений по всему Казахстану.
                </p>
                <p>
                  Наша философия проста: мы верим, что украшения должны быть не просто 
                  красивыми, но и значимыми. Каждое изделие несет в себе историю 
                  мастера, который его создал, и человека, который его носит.
                </p>
                <p>
                  Сегодня наша команда состоит из 15 талантливых ювелиров, каждый из которых 
                  вносит свой уникальный вклад в создание украшений, достойных вас.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Наши ценности
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em]">
              То, во что мы верим
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-[#E0E0E0]">
                  <value.icon className="w-7 h-7 text-[#C9A86C]" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl mb-3">{value.title}</h3>
                <p className="text-[#6B6B6B] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C9A86C] mb-4">
              Процесс создания
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-[0.02em]">
              От идеи до украшения
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Дизайн',
                description: 'Наши дизайнеры создают эскизы, вдохновляясь природой, архитектурой и искусством.',
              },
              {
                step: '02',
                title: 'Подбор материалов',
                description: 'Мы тщательно отбираем драгоценные металлы и камни только от проверенных поставщиков.',
              },
              {
                step: '03',
                title: 'Создание',
                description: 'Наши мастера вручную создают каждое изделие, уделяя внимание каждой детали.',
              },
              {
                step: '04',
                title: 'Контроль качества',
                description: 'Каждое украшение проходит строгую проверку перед тем, как попасть к вам.',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <span className="font-serif text-4xl text-[#C9A86C]/30 mb-4 block">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-24 bg-[#2D2D2D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '10+', label: 'Лет опыта' },
              { number: '15', label: 'Мастеров' },
              { number: '5000+', label: 'Довольных клиентов' },
              { number: '100%', label: 'Ручная работа' },
            ].map((stat, index) => (
              <div key={index}>
                <span className="font-serif text-4xl lg:text-5xl text-[#C9A86C] block mb-2">
                  {stat.number}
                </span>
                <span className="text-sm text-[#A0A0A0] uppercase tracking-[0.1em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
