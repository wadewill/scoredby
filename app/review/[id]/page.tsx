import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { REVIEWS, REVIEW_DETAILS, CATS } from '@/data/reviews'
import ReviewDetailClient from './ReviewDetailClient'

export async function generateStaticParams() {
  return REVIEWS.map(r => ({ id: r.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const review = REVIEWS.find(r => r.id === params.id)
  if (!review) return {}
  return {
    title: `${review.title_en} — Scoredby.com`,
    description: review.excerpt_en,
    openGraph: {
      title: review.title_en,
      description: review.excerpt_en,
      url: `https://scoredby.com/review/${review.id}`,
    },
  }
}

export default function ReviewPage({ params }: { params: { id: string } }) {
  const review = REVIEWS.find(r => r.id === params.id)
  if (!review) notFound()
  const detail = REVIEW_DETAILS[params.id] ?? null
  const cat = CATS[review.category]
  return <ReviewDetailClient review={review} detail={detail} cat={cat} />
}
