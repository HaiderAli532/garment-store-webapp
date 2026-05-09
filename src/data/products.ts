import type { Category, Product } from '../types/product'

export const categories: Category[] = [
  { id: 'boys', title: 'Boys', image: 'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'girls', title: 'Girls', image: 'https://images.pexels.com/photos/1620770/pexels-photo-1620770.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'baby', title: 'Baby', image: 'https://images.pexels.com/photos/459953/pexels-photo-459953.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'party', title: 'Party Wear', image: 'https://images.pexels.com/photos/5935728/pexels-photo-5935728.jpeg?auto=compress&cs=tinysrgb&w=900' },
]

export const products: Product[] = [
  {
    id: 'denim-explorer-set',
    name: 'Denim Explorer Set',
    price: 49,
    rating: 5,
    image: 'https://images.pexels.com/photos/5559987/pexels-photo-5559987.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'boys',
    description: 'Premium two-piece look with breathable cotton lining for all-day comfort.',
    images: [
      'https://images.pexels.com/photos/5559987/pexels-photo-5559987.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1620768/pexels-photo-1620768.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/5886042/pexels-photo-5886042.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  {
    id: 'floral-day-dress',
    name: 'Floral Day Dress',
    price: 39,
    rating: 4,
    image: 'https://images.pexels.com/photos/5623078/pexels-photo-5623078.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'girls',
    description: 'Soft floral day dress tailored for playful moments and comfort.',
  },
  {
    id: 'cloud-knit-romper',
    name: 'Cloud Knit Romper',
    price: 29,
    rating: 5,
    image: 'https://images.pexels.com/photos/3661367/pexels-photo-3661367.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'baby',
    description: 'Warm and stretchable romper made with delicate knit fabric.',
  },
  {
    id: 'weekend-hoodie',
    name: 'Weekend Hoodie',
    price: 34,
    rating: 4,
    image: 'https://images.pexels.com/photos/1620768/pexels-photo-1620768.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'unisex',
    description: 'Casual hoodie for everyday adventures.',
  },
]
