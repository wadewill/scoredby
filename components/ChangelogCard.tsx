import Link from 'next/link'
import { ChangelogEntry } from '@/lib/changelog'
import { Lang } from '@/context/LangContext'
import ScoreDiff from './ScoreDiff'

function typeBadgeClass(type: string, scoreBefore?: number, scoreAfter?: number): string {
  if (type === 'score_update') {
    return (scoreAfter ?? 0) >= (scoreBefore ?? 0) ? 'badge-score-up' : 'badge-score-down'
  }
  const map: Record<string, string> = {
    price_change:   'badge-price',
    feature_update: 'badge-feature',
    new_review:     'badge-new-review',
    retest:         'badge-retest',
  }
  return map[type] ?? 'badge-retest'
}

function typeLabelEn(type: string): string {
  const map: Record<string, string> = {
    score_update:   'Score Update',
    price_change:   'Price Change',
    feature_update: 'Feature Update',
    new_review:     'New Review',
    retest:         'Retest',
  }
  return map[type] ?? type
}

function typeLabelZh(type: string): string {
  const map: Record<string, string> = {
    score_update:   '分数变更',
    price_change:   '价格变化',
    feature_update: '功能更新',
    new_review:     '新评测',
    retest:         '重新测试',
  }
  return map[type] ?? type
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

interface Props {
  entry: ChangelogEntry
  lang: Lang
}

export default function ChangelogCard({ entry: e, lang }: Props) {
  const title = lang === 'zh' ? e.title_zh : e.title_en
  const body  = lang === 'zh' ? e.body_zh  : e.body_en
  const excerpt = body ? body.replace(/<[^>]+>/g, '').slice(0, 120) + (body.length > 120 ? '…' : '') : ''
  const toolName = e.review
    ? (lang === 'zh' ? e.review.title_en.split('—')[0].trim() : e.review.title_en.split('—')[0].trim())
    : e.review_id
  const badgeCls = typeBadgeClass(e.type, e.score_before, e.score_after)
  const typeLabel = lang === 'zh' ? typeLabelZh(e.type) : typeLabelEn(e.type)

  return (
    <div className="cl-card">
      <div className="cl-card-head">
        <div className="cl-card-tool">
          <div className="cl-tool-icon">{e.review?.icon ?? '🤖'}</div>
          <div className="cl-tool-name">{toolName}</div>
        </div>
        <span className={`cl-type-badge ${badgeCls}`}>{typeLabel}</span>
      </div>
      <div className="cl-card-title">{title}</div>
      {e.type === 'score_update' && e.score_before != null && e.score_after != null && (
        <ScoreDiff before={e.score_before} after={e.score_after} inline />
      )}
      {excerpt && (
        <div className="cl-card-body">
          <div className="cl-card-excerpt">{excerpt}</div>
        </div>
      )}
      <div className="cl-card-footer">
        <span className="cl-date">{formatDate(e.published_at)}</span>
        <Link href={`/changelog/${e.id}`} className="cl-read-link">
          {lang === 'zh' ? '阅读全文 →' : 'Read more →'}
        </Link>
      </div>
    </div>
  )
}
