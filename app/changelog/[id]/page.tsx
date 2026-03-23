import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ChangelogDetailClient from './ChangelogDetailClient'

async function fetchEntry(id: string) {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  try {
    const res = await fetch(`${base}/api/changelog/${id}`, { next: { revalidate: 60 } })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const entry = await fetchEntry(params.id)
  if (!entry) return {}
  return {
    title: `${entry.title_en} — Scoredby.com`,
    description: entry.body_en?.replace(/<[^>]+>/g, '').slice(0, 160),
    openGraph: {
      title: entry.title_en,
      description: entry.body_en?.replace(/<[^>]+>/g, '').slice(0, 160),
      url: `https://scoredby.com/changelog/${params.id}`,
    },
  }
}

export default async function ChangelogDetailPage({ params }: { params: { id: string } }) {
  const entry = await fetchEntry(params.id)
  if (!entry) notFound()
  return <ChangelogDetailClient entry={entry} />
}
