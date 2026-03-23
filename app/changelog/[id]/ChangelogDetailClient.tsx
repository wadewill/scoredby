'use client'
import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import { ChangelogEntry } from '@/lib/changelog'
import ScoreDiff from '@/components/ScoreDiff'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import Footer from '@/components/Footer'
import { REVIEWS } from '@/data/reviews'

function typeLabelEn(type: string) {
  const m: Record<string, string> = { score_update: 'Score Update', price_change: 'Price Change', feature_update: 'Feature Update', new_review: 'New Review', retest: 'Retest' }
  return m[type] ?? type
}
function typeLabelZh(type: string) {
  const m: Record<string, string> = { score_update: '分数变更', price_change: '价格变化', feature_update: '功能更新', new_review: '新评测', retest: '重新测试' }
  return m[type] ?? type
}
function typeBadgeCls(type: string, before?: number, after?: number) {
  if (type === 'score_update') return (after ?? 0) >= (before ?? 0) ? 'badge-score-up' : 'badge-score-down'
  const m: Record<string, string> = { price_change: 'badge-price', feature_update: 'badge-feature', new_review: 'badge-new-review', retest: 'badge-retest' }
  return m[type] ?? 'badge-retest'
}
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

interface Props { entry: ChangelogEntry }

export default function ChangelogDetailClient({ entry: e }: Props) {
  const { lang } = useLang()
  const isZh = lang === 'zh'
  const title  = isZh ? e.title_zh  : e.title_en
  const body   = isZh ? e.body_zh   : e.body_en
  const cls    = typeBadgeCls(e.type, e.score_before, e.score_after)
  const typeLabel = isZh ? typeLabelZh(e.type) : typeLabelEn(e.type)
  const toolName = e.review
    ? e.review.title_en.split('—')[0].trim()
    : e.review_id

  // Related reviews from same tool
  const sameToolReview = REVIEWS.find(r => r.id === e.review_id)

  return (
    <>
      <div className="cl-detail-wrap">
        {/* Breadcrumb */}
        <div className="cl-detail-breadcrumb">
          <Link href="/">{isZh ? '首页' : 'Home'}</Link>
          <span>›</span>
          <Link href="/changelog">{isZh ? '更新日志' : 'Updates'}</Link>
          <span>›</span>
          <span style={{ color: 'var(--ink2)' }}>{toolName}</span>
        </div>

        {/* Meta */}
        <div className="cl-detail-meta">
          <div className="cl-tool-icon" style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)', display: 'grid', placeItems: 'center', fontSize: 20 }}>
            {e.review?.icon ?? '🤖'}
          </div>
          <span style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>{toolName}</span>
          <span className={`cl-type-badge ${cls}`}>{typeLabel}</span>
          <span style={{ fontSize: 12, color: 'var(--ink3)' }}>{formatDate(e.published_at)}</span>
        </div>

        {/* Title */}
        <h1 className="cl-detail-title">{title}</h1>

        {/* Score change block */}
        {e.type === 'score_update' && e.score_before != null && e.score_after != null && (
          <ScoreDiff before={e.score_before} after={e.score_after} />
        )}

        {/* Body */}
        {body && (
          <MarkdownRenderer content={body} />
        )}

        {/* Link to full review */}
        {sameToolReview && (
          <div style={{ marginTop: 36, padding: '16px 20px', background: 'var(--blue-bg)', border: '1px solid rgba(22,88,243,.15)', borderRadius: 'var(--r-lg)' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--blue)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 6 }}>
              {isZh ? '完整评测' : 'Full Review'}
            </div>
            <Link href={`/review/${sameToolReview.id}`} style={{ fontWeight: 600, color: 'var(--blue)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {sameToolReview[`title_${lang}`]} →
            </Link>
          </div>
        )}

        {/* Back link */}
        <Link href="/changelog" className="cl-back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 36, fontSize: 13, fontWeight: 500, color: 'var(--blue)' }}>
          ← {isZh ? '返回更新日志' : 'Back to updates'}
        </Link>
      </div>

      <Footer lang={lang} />
    </>
  )
}
