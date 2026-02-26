import type { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Кольца',
    image: '/images/category-rings.jpg',
    slug: 'rings',
  },
  {
    id: '2',
    name: 'Серьги',
    image: '/images/category-earrings.jpg',
    slug: 'earrings',
  },
  {
    id: '3',
    name: 'Подвески',
    image: '/images/category-necklaces.jpg',
    slug: 'necklaces',
  },
  {
    id: '4',
    name: 'Браслеты',
    image: '/images/category-bracelets.jpg',
    slug: 'bracelets',
  },
];

export const products: Product[] = [
  {
    id: 'ring-001',
    name: 'Кольцо Solitaire',
    price: 247500,
    category: 'rings',
    material: 'gold',
    gemstone: 'diamond',
    images: ['/images/product-ring-1.jpg', '/images/instagram-1.jpg'],
    description: 'Классическое кольцо Solitaire с бриллиантом. Воплощение вечной элегантности и изысканности.',
    details: {
      metal: '18K желтое золото',
      weight: '3.5 г',
      dimensions: 'Верхняя часть: 6 мм',
      gemstone: 'Бриллиант',
      carat: '0.5 карат',
    },
    sizes: ['16', '16.5', '17', '17.5', '18', '18.5', '19'],
    inStock: true,
    isBestseller: true,
    hasEngraving: true,
  },
  {
    id: 'ring-002',
    name: 'Кольцо с морганитом',
    price: 209000,
    category: 'rings',
    material: 'rose-gold',
    gemstone: 'morganite',
    images: ['/images/product-ring-2.jpg'],
    description: 'Нежное кольцо с розовым морганитом в оправе из розового золота. Романтичный выбор для особых моментов.',
    details: {
      metal: '14K розовое золото',
      weight: '2.8 г',
      dimensions: 'Камень: 8x6 мм',
      gemstone: 'Морганит',
      carat: '1.2 карат',
    },
    sizes: ['16', '16.5', '17', '17.5', '18', '18.5'],
    inStock: true,
    isNew: true,
    hasEngraving: true,
  },
  {
    id: 'necklace-001',
    name: 'Подвеска Diamond',
    price: 154000,
    category: 'necklaces',
    material: 'gold',
    gemstone: 'diamond',
    images: ['/images/product-necklace-1.jpg', '/images/instagram-3.jpg'],
    description: 'Изящная подвеска с бриллиантом на тонкой цепочке. Минимализм, который подчеркивает вашу индивидуальность.',
    details: {
      metal: '18K желтое золото',
      weight: '2.1 г',
      dimensions: 'Подвеска: 4 мм, Цепочка: 42-45 см',
      gemstone: 'Бриллиант',
      carat: '0.1 карат',
    },
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'necklace-002',
    name: 'Сет из трех цепочек',
    price: 176000,
    category: 'necklaces',
    material: 'gold',
    images: ['/images/product-necklace-2.jpg'],
    description: 'Набор из трех золотых цепочек разной длины для создания эффекта многослойности.',
    details: {
      metal: '14K желтое золото',
      weight: '4.5 г',
      dimensions: 'Длины: 40 см, 45 см, 50 см',
    },
    inStock: true,
    isNew: true,
  },
  {
    id: 'earrings-001',
    name: 'Серьги Pearl Drop',
    price: 121000,
    category: 'earrings',
    material: 'gold',
    gemstone: 'pearl',
    images: ['/images/product-earrings-1.jpg'],
    description: 'Элегантные серьги с натуральным жемчугом. Классика, которая никогда не выходит из моды.',
    details: {
      metal: '18K желтое золото',
      weight: '3.2 г',
      dimensions: 'Длина: 15 мм, Жемчуг: 8 мм',
      gemstone: 'Натуральный жемчуг',
    },
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'earrings-002',
    name: 'Конго с бриллиантами',
    price: 192500,
    category: 'earrings',
    material: 'gold',
    gemstone: 'diamond',
    images: ['/images/product-earrings-2.jpg'],
    description: 'Стильные золотые конго с дорожкой из мелких бриллиантов. Современная классика.',
    details: {
      metal: '18K желтое золото',
      weight: '2.8 г',
      dimensions: 'Диаметр: 12 мм',
      gemstone: 'Бриллиант',
      carat: '0.3 карат',
    },
    inStock: true,
  },
  {
    id: 'bracelet-001',
    name: 'Браслет Tennis',
    price: 302500,
    category: 'bracelets',
    material: 'gold',
    gemstone: 'diamond',
    images: ['/images/product-bracelet-1.jpg'],
    description: 'Иконичный теннисный браслет с бриллиантами. Роскошь, которую можно носить каждый день.',
    details: {
      metal: '18K желтое золото',
      weight: '5.5 г',
      dimensions: 'Длина: 17 см, Ширина: 2 мм',
      gemstone: 'Бриллиант',
      carat: '1.0 карат',
    },
    sizes: ['16 см', '17 см', '18 см', '19 см'],
    inStock: true,
    isBestseller: true,
    hasEngraving: true,
  },
  {
    id: 'bracelet-002',
    name: 'Набор браслетов',
    price: 231000,
    category: 'bracelets',
    material: 'gold',
    images: ['/images/product-bracelet-2.jpg', '/images/instagram-4.jpg'],
    description: 'Набор из пяти золотых браслетов разных фактур для стильного многослойного образа.',
    details: {
      metal: '14K желтое золото',
      weight: '8.0 г',
      dimensions: 'Разные ширины: 2-5 мм',
    },
    sizes: ['16 см', '17 см', '18 см'],
    inStock: true,
    isNew: true,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};

export const getBestsellers = (): Product[] => {
  return products.filter((product) => product.isBestseller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter((product) => product.isNew);
};

// Форматирование цены в тенге
export const formatPrice = (price: number): string => {
  return price.toLocaleString('kk-KZ') + ' ₸';
};
