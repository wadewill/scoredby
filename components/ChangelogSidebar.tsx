'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChangelogEntry } from '@/lib/changelog'
import { Lang } from '@/context/LangContext'

function typeBadgeCls(type: string, before?: number, after?: number) {
  if (type === 'score_update') return (after ?? 0) >= (before ?? 0) ? 'badge-score-up' : 'badge-score-down'
  const m: Record<string, string> = { price_change: 'badge-price', feature_update: 'badge-feature', new_review: 'badge-new-review', retest: 'badge-retest' }
  return m[type] ?? 'badge-retest'
}

function typeLabelShort(type: string, lang: Lang): string {
  if (lang === 'zh') {
    const m: Record<string, string> = { score_update: '分数变更', price_change: '价格', feature_update: '功能', new_review: '新评测', retest: '重测' }
    return m[type] ?? type
  }
  const m: Record<string, string> = { score_update: 'Score', price_change: 'Price', feature_update: 'Feature', new_review: 'New', retest: 'Retest' }
  return m[type] ?? type
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

interface Props { lang: Lang }

export default function ChangelogSidebar({ lang }: Props) {
  const [entries, setEntries] = useState<ChangelogEntry[]>([])

  useEffect(() => {
    fetch('/api/changelog/list?limit=5')
      .then(r => r.ok ? r.json() : { data: [] })
      .then(({ data }) => setEntries(data ?? []))
      .catch(() => {})
  }, [])

  if (entries.length === 0) return null

  const heading = lang === 'zh' ? '近期更新' : 'Recent Updates'
  const viewAll = lang === 'zh' ? '查看全部更新 →' : 'View all updates →'

  return (
    <div className="cl-sidebar-card">
      <div className="cl-sidebar-head">{heading}</div>
      {entries.map(e => {
        const toolName = e.review
          ? e.review.title_en.split('—')[0].trim()
          : e.review_id
        const title = lang === 'zh' ? e.title_zh : e.title_en
        const cls = typeBadgeCls(e.type, e.score_before, e.score_after)
        return (
          <Link key={e.id} href={`/changelog/${e.id}`} className="cl-sidebar-item">
            <div className="cl-sidebar-icon">{e.review?.icon ?? '🤖'}</div>
            <div className="cl-sidebar-text">
              <div className="cl-sidebar-name">{title}</div>
              <div className="cl-sidebar-meta">
                <span className={`cl-type-badge ${cls}`} style={{ fontSize: 9, padding: '1px 5px' }}>
                  {typeLabelShort(e.type, lang)}
                </span>
                {' '}{formatDate(e.published_at)}
              </div>
            </div>
          </Link>
        )
      })}
      <div className="cl-sidebar-footer">
        <Link href="/changelog">{viewAll}</Link>
      </div>
    </div>
  )
}
