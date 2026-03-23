'use client'
import { CATS } from '@/data/reviews'
import { Lang } from '@/context/LangContext'

interface Props {
  activeFilter: string
  onFilter: (f: string) => void
  lang: Lang
  counts: Record<string, number>
  total: number
}

export default function FilterTabs({ activeFilter, onFilter, lang, counts, total }: Props) {
  const allLabel = lang === 'zh' ? '全部' : 'All'

  return (
    <div className="filter-strip">
      <button
        className={`filter-tab${activeFilter === 'all' ? ' active' : ''}`}
        onClick={() => onFilter('all')}
      >
        {allLabel} <span className="tab-count">{total}</span>
      </button>
      {Object.entries(CATS).map(([key, cat]) => (
        <button
          key={key}
          className={`filter-tab${activeFilter === key ? ' active' : ''}`}
          onClick={() => onFilter(key)}
        >
          {cat.icon} {cat[lang]} <span className="tab-count">{counts[key] ?? cat.count}</span>
        </button>
      ))}
    </div>
  )
}
