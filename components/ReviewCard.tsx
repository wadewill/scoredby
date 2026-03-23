import Link from 'next/link'
import { Review, CATS, TAGS_MAP } from '@/data/reviews'
import { Lang } from '@/context/LangContext'

interface Props {
  review: Review
  lang: Lang
}

export default function ReviewCard({ review: r, lang }: Props) {
  const cat = CATS[r.category]
  const barEn = lang === 'zh' ? '英' : 'EN'
  const barCn = lang === 'zh' ? '中' : 'CN'
  const barV  = lang === 'zh' ? '价' : '$'

  return (
    <Link href={`/review/${r.id}`} className="rev-card" style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="rev-card-accent" style={{ background: cat.accent }} />
      <div className="rev-card-body">
        <div className="rev-card-tags">
          <span className={`tag ${cat.color}`}>{cat.icon} {cat[lang]}</span>
          {r.tags.map(k => {
            const tg = TAGS_MAP[k]
            return tg ? <span key={k} className={`tag ${tg.cls}`}>{lang === 'zh' ? tg.zh : tg.en}</span> : null
          })}
        </div>
        <div className="rev-card-title">{r[`title_${lang}`]}</div>
        <div className="rev-card-excerpt">{r[`excerpt_${lang}`]}</div>
      </div>
      <div className="rev-card-footer">
        <div className="rev-card-score-wrap">
          <div className="rev-score-num">{r.score}</div>
          <div className="rev-score-denom">/10</div>
        </div>
        <div className="rev-card-bars">
          <div className="rbar-row">
            <span className="rbar-lbl">{barEn}</span>
            <div className="rbar-track"><div className="rbar-fill g" style={{ width: `${r.scores.en}%` }} /></div>
          </div>
          <div className="rbar-row">
            <span className="rbar-lbl">{barCn}</span>
            <div className="rbar-track"><div className="rbar-fill g" style={{ width: `${r.scores.cn}%` }} /></div>
          </div>
          <div className="rbar-row">
            <span className="rbar-lbl">{barV}</span>
            <div className="rbar-track"><div className="rbar-fill" style={{ width: `${r.scores.value}%` }} /></div>
          </div>
        </div>
      </div>
    </Link>
  )
}
