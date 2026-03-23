export interface ChangelogEntry {
  id: string
  review_id: string
  type: 'score_update' | 'feature_update' | 'price_change' | 'retest' | 'new_review'
  title_en: string
  title_zh: string
  body_en?: string
  body_zh?: string
  score_before?: number
  score_after?: number
  significance?: 'major' | 'minor' | 'patch'
  published_at: string
  created_at: string
  review?: {
    id: string
    icon?: string
    title_en: string
    category: string
  }
}

export async function getChangelogList(params: {
  type?: string
  review_id?: string
  limit?: number
  offset?: number
} = {}): Promise<{ data: ChangelogEntry[]; total: number }> {
  const { limit = 20, offset = 0, type, review_id } = params
  const searchParams = new URLSearchParams()
  if (type) searchParams.set('type', type)
  if (review_id) searchParams.set('review_id', review_id)
  searchParams.set('limit', String(limit))
  searchParams.set('offset', String(offset))

  const base = typeof window !== 'undefined' ? '' : (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000')
  const res = await fetch(`${base}/api/changelog/list?${searchParams}`, { next: { revalidate: 60 } })
  if (!res.ok) return { data: [], total: 0 }
  return res.json()
}

export async function getChangelogEntry(id: string): Promise<ChangelogEntry | null> {
  const base = typeof window !== 'undefined' ? '' : (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000')
  const res = await fetch(`${base}/api/changelog/${id}`, { next: { revalidate: 60 } })
  if (!res.ok) return null
  return res.json()
}
