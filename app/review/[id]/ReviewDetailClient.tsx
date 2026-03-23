'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import { Review, ReviewDetail, Category, TAGS_MAP } from '@/data/reviews'
import Footer from '@/components/Footer'
import { ChangelogEntry } from '@/lib/changelog'

function typeBadgeCls(type: string, before?: number | null, after?: number | null) {
  if (type === 'score_update') return (after ?? 0) >= (before ?? 0) ? 'badge-score-up' : 'badge-score-down'
  const m: Record<string, string> = { price_change: 'badge-price', feature_update: 'badge-feature', new_review: 'badge-new-review', retest: 'badge-retest' }
  return m[type] ?? 'badge-retest'
}
function typeLabelEn(type: string) {
  const m: Record<string, string> = { score_update: 'Score Update', price_change: 'Price Change', feature_update: 'Feature Update', new_review: 'New Review', retest: 'Retest' }
  return m[type] ?? type
}
function typeLabelZh(type: string) {
  const m: Record<string, string> = { score_update: '分数变更', price_change: '价格变化', feature_update: '功能更新', new_review: '新评测', retest: '重测' }
  return m[type] ?? type
}

interface Props {
  review: Review
  detail: ReviewDetail | null
  cat: Category
}

export default function ReviewDetailClient({ review: r, detail: d, cat }: Props) {
  const { lang } = useLang()
  const [activeTab, setActiveTab] = useState(0)
  const [updates, setUpdates] = useState<ChangelogEntry[]>([])
  const isZh = lang === 'zh'

  useEffect(() => {
    fetch(`/api/changelog/list?review_id=${r.id}&limit=5`)
      .then(res => res.json())
      .then(({ data }) => { if (Array.isArray(data)) setUpdates(data) })
      .catch(() => {})
  }, [r.id])

  const tabs = [
    isZh ? '详细评测' : 'Overview',
    isZh ? '评分详情' : 'Scores',
    isZh ? '定价对比' : 'Pricing',
  ]

  return (
    <>
      {/* DETAIL HERO */}
      <div className="detail-hero">
        <div className="detail-hero-inner">
          <div className="detail-breadcrumb">
            <Link href="/">{isZh ? '首页' : 'Home'}</Link>
            <span>›</span>
            <Link href="/#reviews">{isZh ? '评测' : 'Reviews'}</Link>
            <span>›</span>
            <span style={{ color: 'var(--ink2)' }}>{r[`title_${lang}`].split('—')[0].trim()}</span>
          </div>
          <div className="detail-top">
            <div>
              <div className="detail-icon-name">
                <div className="detail-tool-icon">{r.icon}</div>
                <div>
                  <div className="detail-tool-name">{r[`title_${lang}`].split('—')[0].trim()}</div>
                  {d && <div className="detail-tool-tagline">{d[`tagline_${lang}`]}</div>}
                </div>
              </div>
              <div className="detail-meta-row">
                <span className="detail-meta-item">
                  <span className={`tag ${cat.color}`}>{cat.icon} {cat[lang]}</span>
                </span>
                {r.tags.map(k => {
                  const tg = TAGS_MAP[k]
                  return tg ? <span key={k} className={`tag ${tg.cls}`}>{isZh ? tg.zh : tg.en}</span> : null
                })}
                <span className="detail-meta-item">📅 {isZh ? '评测日期' : 'Reviewed'}: {r.date}</span>
              </div>
            </div>
            <div className="detail-score-card">
              <div className="dsc-overall-label">{isZh ? '综合评分' : 'Overall Score'}</div>
              <div className="dsc-overall-num">{r.score}</div>
              <div className="dsc-overall-denom">/ 10</div>
              <div className="dsc-bars">
                {d?.score_breakdown.map((sb, i) => (
                  <div key={i} className="dsc-bar-row">
                    <span className="dsc-bar-lbl">{sb[`label_${lang}`]}</span>
                    <div className="dsc-bar-track">
                      <div className={`dsc-bar-fill${sb.g ? ' g' : ''}`} style={{ width: `${sb.val}%` }} />
                    </div>
                    <span className="dsc-bar-val">{sb.val}</span>
                  </div>
                )) ?? (
                  <>
                    <div className="dsc-bar-row">
                      <span className="dsc-bar-lbl">EN</span>
                      <div className="dsc-bar-track"><div className="dsc-bar-fill g" style={{ width: `${r.scores.en}%` }} /></div>
                      <span className="dsc-bar-val">{r.scores.en}</span>
                    </div>
                    <div className="dsc-bar-row">
                      <span className="dsc-bar-lbl">CN</span>
                      <div className="dsc-bar-track"><div className="dsc-bar-fill g" style={{ width: `${r.scores.cn}%` }} /></div>
                      <span className="dsc-bar-val">{r.scores.cn}</span>
                    </div>
                    <div className="dsc-bar-row">
                      <span className="dsc-bar-lbl">{isZh ? '价' : '$'}</span>
                      <div className="dsc-bar-track"><div className="dsc-bar-fill" style={{ width: `${r.scores.value}%` }} /></div>
                      <span className="dsc-bar-val">{r.scores.value}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="detail-tabs">
            {tabs.map((tab, i) => (
              <button
                key={i}
                className={`detail-tab${activeTab === i ? ' active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* DETAIL BODY */}
      <div className="detail-wrap">
        <div>
          {/* Tab 0: Overview */}
          <div className={`detail-panel${activeTab === 0 ? ' active' : ''}`} style={{ display: activeTab === 0 ? 'block' : 'none' }}>
            {d ? (
              <>
                <div className="prose" dangerouslySetInnerHTML={{ __html: d[`overview_${lang}`] }} />
                <div className="pros-cons" style={{ marginTop: 24 }}>
                  <div className="pros-card">
                    <div className="pc-title">{isZh ? '优点' : "What works"}</div>
                    <ul className="pc-list">
                      {d[`pros_${lang}`].map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                  <div className="cons-card">
                    <div className="pc-title">{isZh ? '缺点' : "What doesn't"}</div>
                    <ul className="pc-list">
                      {d[`cons_${lang}`].map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="verdict-strip">
                  <div className="vs-label">{isZh ? '我们的结论' : 'Our Verdict'}</div>
                  <div className="vs-text" dangerouslySetInnerHTML={{ __html: d[`verdict_${lang}`] }} />
                </div>
                <div className="who-grid">
                  <div className="who-card buy">
                    <div className="who-card-title">{isZh ? '适合你如果…' : "Buy if you're…"}</div>
                    <ul>{d[`who_buy_${lang}`].map((x, i) => <li key={i}>{x}</li>)}</ul>
                  </div>
                  <div className="who-card skip">
                    <div className="who-card-title">{isZh ? '跳过如果…' : "Skip if you're…"}</div>
                    <ul>{d[`who_skip_${lang}`].map((x, i) => <li key={i}>{x}</li>)}</ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="prose">
                <p>{isZh ? '完整评测即将发布，请关注下周更新。' : 'Full review coming soon. Check back next week.'}</p>
                <div className="verdict-strip" style={{ marginTop: 20 }}>
                  <div className="vs-label">{isZh ? '简评' : 'Quick Take'}</div>
                  <div className="vs-text">{r[`verdict_${lang}`]}</div>
                </div>
                <p style={{ marginTop: 16 }}>{r[`excerpt_${lang}`]}</p>
              </div>
            )}
          </div>

          {/* Tab 1: Scores */}
          <div style={{ display: activeTab === 1 ? 'block' : 'none' }}>
            {d ? (
              <div className="score-breakdown">
                <div className="sbd-row head">
                  <span className="sbd-head-lbl">{isZh ? '指标' : 'Metric'}</span>
                  <span className="sbd-head-lbl">{isZh ? '得分' : 'Score'}</span>
                  <span className="sbd-head-lbl"></span>
                </div>
                {d.score_breakdown.map((sb, i) => (
                  <div key={i} className="sbd-row">
                    <span className="sbd-name">{sb[`label_${lang}`]}</span>
                    <div className="sbd-bar-bg"><div className="sbd-bar-inner" style={{ width: `${sb.val}%` }} /></div>
                    <span className="sbd-val">{sb.val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="score-breakdown">
                {[
                  { label_en: 'English Quality', label_zh: '英文质量', val: r.scores.en },
                  { label_en: 'Chinese Quality', label_zh: '中文质量', val: r.scores.cn },
                  { label_en: 'Value for Money', label_zh: '性价比',   val: r.scores.value },
                ].map((sb, i) => (
                  <div key={i} className="sbd-row">
                    <span className="sbd-name">{isZh ? sb.label_zh : sb.label_en}</span>
                    <div className="sbd-bar-bg"><div className="sbd-bar-inner" style={{ width: `${sb.val}%` }} /></div>
                    <span className="sbd-val">{sb.val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tab 2: Pricing */}
          <div style={{ display: activeTab === 2 ? 'block' : 'none' }}>
            {d ? (
              <div className="pricing-table">
                <div className="pt-row head">
                  <span className="pt-head-lbl">{isZh ? '套餐' : 'Plan'}</span>
                  <span className="pt-head-lbl">SGD</span>
                  <span className="pt-head-lbl">CNY</span>
                  <span className="pt-head-lbl">{isZh ? '包含功能' : 'Features'}</span>
                </div>
                {d.pricing_table.map((row, i) => (
                  <div key={i} className="pt-row">
                    <span className="pt-plan">{row.plan}</span>
                    <span className="pt-price">{row.sgd}</span>
                    <span className="pt-price"><span className="cny">{row.cny}</span></span>
                    <span className="pt-features">{isZh ? row.features_zh : row.features_en}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="prose">
                <p style={{ color: 'var(--ink3)' }}>{isZh ? '定价信息即将发布。' : 'Pricing information coming soon.'}</p>
              </div>
            )}
          </div>
        </div>

        {/* DETAIL SIDEBAR */}
        <aside className="detail-sidebar">
          {d && (
            <div className="detail-info-card">
              <div className="dic-head">{isZh ? '工具信息' : 'Tool Info'}</div>
              <div className="dic-row"><span className="dic-label">{isZh ? '发布时间' : 'Released'}</span><span className="dic-val">{d.launched}</span></div>
              <div className="dic-row"><span className="dic-label">{isZh ? '定价' : 'Pricing'}</span><span className="dic-val">{isZh ? d.pricing_zh : d.pricing_en}</span></div>
              <div className="dic-row"><span className="dic-label">{isZh ? '官网' : 'Website'}</span><span className="dic-val"><a href={`https://${d.website}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)' }}>{d.website}</a></span></div>
            </div>
          )}
          <div className="detail-cta-card">
            <div className="dcta-title">{isZh ? '前往体验' : 'Try this tool'}</div>
            <div className="dcta-desc">{isZh ? '亲自测试，看是否适合你的工作流' : 'Test it yourself and see if it fits your workflow'}</div>
            <a href={r.affiliate} target="_blank" rel="noopener noreferrer" className="dcta-btn">
              {isZh ? '访问官网 →' : 'Visit Website →'}
            </a>
            <div className="dcta-note">{isZh ? '含推广链接，我们可能获得佣金' : 'Affiliate link — we may earn commission'}</div>
          </div>

          {updates.length > 0 && (
            <div className="cl-sidebar-card">
              <div className="cl-sidebar-head">{isZh ? '更新记录' : 'Update History'}</div>
              {updates.map(u => (
                <Link key={u.id} href={`/changelog/${u.id}`} className="cl-sidebar-item">
                  <span className={`cl-type-badge ${typeBadgeCls(u.type, u.score_before, u.score_after)}`} style={{ fontSize: 10, padding: '1px 6px' }}>
                    {isZh ? typeLabelZh(u.type) : typeLabelEn(u.type)}
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--ink)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {isZh ? u.title_zh : u.title_en}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--ink3)', flexShrink: 0 }}>
                    {new Date(u.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </Link>
              ))}
              <Link href="/changelog" style={{ display: 'block', textAlign: 'center', fontSize: 12, color: 'var(--blue)', marginTop: 8 }}>
                {isZh ? '查看所有更新 →' : 'View all updates →'}
              </Link>
            </div>
          )}
        </aside>
      </div>

      <Footer lang={lang} />
    </>
  )
}
