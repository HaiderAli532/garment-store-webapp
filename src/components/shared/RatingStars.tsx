interface RatingStarsProps {
  rating: number
}

export function RatingStars({ rating }: RatingStarsProps) {
  return <span>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
}
