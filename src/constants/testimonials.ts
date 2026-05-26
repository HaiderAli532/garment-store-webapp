export interface Testimonial {
  id: string
  name: string
  text: string
  image: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sarah',
    name: 'Sarah K.',
    text: 'The quality feels premium and the fit is perfect. My daughter loved every piece!',
    image:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
  },
  {
    id: 'ahmed',
    name: 'Ahmed R.',
    text: 'Fast delivery and stylish outfits. It feels like a high-end kids brand.',
    image:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
  },
  {
    id: 'mina',
    name: 'Mina J.',
    text: 'Soft fabrics, vibrant colors, and easy ordering. This is now our go-to kids store.',
    image:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: 5,
  },
]
