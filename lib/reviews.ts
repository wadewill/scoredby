import { REVIEWS, REVIEW_DETAILS, type Review, type ReviewDetail } from '@/data/reviews'

export function getAllReviews(): Review[] {
  return REVIEWS
}

export function getReviewById(id: string): Review | undefined {
  return REVIEWS.find(r => r.id === id)
}

export function getReviewDetail(id: string): ReviewDetail | undefined {
  return REVIEW_DETAILS[id]
}

export function getReviewsByCategory(category: string): Review[] {
  return REVIEWS.filter(r => r.category === category)
}
