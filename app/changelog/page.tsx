'use client'
import { useState, useEffect } from 'react'
import { useLang } from '@/context/LangContext'
import { ChangelogEntry } from '@/lib/changelog'
import ChangelogCard from '@/components/ChangelogCard'
import Footer from '@/components/Footer'

const TYPE_TABS = [
  { key: '', en: 'All',            zh: '全部' },
  { key: 'score_update',   en: 'Score Changes',  zh: '分数变更' },
  { key: 'feature_update', en: 'Feature Updates', zh: '功能更新' },
  { key: 'price_change',   en: 'Price Changes',   zh: '价格变化' },
  { key: 'new_review',     en: 'New Reviews',     zh: '新评测' },
]

export default function ChangelogPage() {
  const { lang } = useLang()
  const [activeType, setActiveType] = useState('')
  const [entries, setEntries] = useState<ChangelogEntry[]>([])
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const isZh = lang === 'zh'
  const LIMIT = 20

  useEffect(() => {
    setOffset(0)
    setEntries([])
  }, [activeType])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams({ limit: String(LIMIT), offset: String(offset) })
    if (activeType) params.set('type', activeType)
    fetch(`/api/changelog/list?${params}`)
      .then(r => r.ok ? r.json() : { data: [], total: 0 })
      .then(({ data, total: t }) => {
        setEntries(prev => offset === 0 ? (data ?? []) : [...prev, ...(data ?? [])])
        setTotal(t ?? 0)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [activeType, offset])

  return (
    <>
      {/* Page header */}
      <div className="cl-page-header">
        <div className="cl-page-header-inner">
          <h1 className="cl-page-title">{isZh ? '评测更新日志' : 'Review Updates'}</h1>
          <p className="cl-page-sub">
            {isZh
              ? '每当工具发布重大更新，我们重新测试并更新评分。评分跟随产品一起变化。'
              : 'We retest tools when they ship major changes. Scores update when the product does.'}
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="cl-filter-bar">
        {TYPE_TABS.map(tab => (
          <button
            key={tab.key}
            className={`filter-tab${activeType === tab.key ? ' active' : ''}`}
            onClick={() => setActiveType(tab.key)}
          >
            {isZh ? tab.zh : tab.en}
            {tab.key === '' && total > 0 && <span className="tab-count">{total}</span>}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="cl-list-wrap">
        {loading && entries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink3)', fontSize: 14 }}>
            {isZh ? '加载中…' : 'Loading…'}
          </div>
        )}

        {!loading && entries.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--ink3)', fontSize: 14 }}>
            {isZh ? '暂无更新日志。数据连接后将显示内容。' : 'No updates yet. Content will appear once Supabase is connected.'}
          </div>
        )}

        {entries.map(entry => (
          <ChangelogCard key={entry.id} entry={entry} lang={lang} />
        ))}

        {entries.length < total && (
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <button
              className="btn-hero-secondary"
              onClick={() => setOffset(o => o + LIMIT)}
              disabled={loading}
            >
              {isZh ? '加载更多' : 'Load more'}
            </button>
          </div>
        )}
      </div>

      <Footer lang={lang} />
    </>
  )
}
