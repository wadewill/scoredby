'use client'
import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { REVIEWS, CATS } from '@/data/reviews'
import ReviewCard from '@/components/ReviewCard'
import FilterTabs from '@/components/FilterTabs'
import ChangelogSidebar from '@/components/ChangelogSidebar'
import Footer from '@/components/Footer'
import Link from 'next/link'

const FEATURED_ID = 'claude4'

const CMP_TABS = ['writing', 'research', 'image', 'productivity', 'coding', 'voice']
const CMP_DATA: Record<string, { headers_en: string[]; headers_zh: string[]; hl: number; rows_en: string[][]; rows_zh: string[][] }> = {
  writing: {
    headers_en: ['Feature', 'Claude 4', 'ChatGPT Plus', 'Writesonic', 'Jasper AI', 'Copy.ai'],
    headers_zh: ['功能', 'Claude 4', 'ChatGPT Plus', 'Writesonic', 'Jasper AI', 'Copy.ai'],
    hl: 1,
    rows_en: [
      ['Chinese Quality', '✓ Excellent', '✓ Good', '✓ Best-in-class', '✗ Weak', '✗ Limited'],
      ['Context Window', '200K tokens', '128K tokens', '32K tokens', '30K tokens', '16K tokens'],
      ['Price / mo', '$20 / ¥145', '$20 / ¥145', '$13 / ¥95', '$39 / ¥282', '$36 / ¥261'],
      ['Free Tier', '✓', '✓', '✓', '✗', '✓'],
      ['Best For', 'Long docs', 'Coding, plugins', 'SMB marketing', 'Enterprise teams', 'Workflow automation'],
    ],
    rows_zh: [
      ['中文质量', '✓ 优秀', '✓ 良好', '✓ 最佳', '✗ 较弱', '✗ 有限'],
      ['上下文窗口', '200K tokens', '128K tokens', '32K tokens', '30K tokens', '16K tokens'],
      ['月费', '$20 / ¥145', '$20 / ¥145', '$13 / ¥95', '$39 / ¥282', '$36 / ¥261'],
      ['免费套餐', '✓', '✓', '✓', '✗', '✓'],
      ['适合场景', '长文档', '编程、插件', '中小企业营销', '企业团队', '工作流自动化'],
    ],
  },
  research: {
    headers_en: ['Feature', 'Perplexity Pro', 'NotebookLM', 'Elicit', 'Consensus', 'Gemini Pro'],
    headers_zh: ['功能', 'Perplexity Pro', 'NotebookLM', 'Elicit', 'Consensus', 'Gemini Pro'],
    hl: 1,
    rows_en: [
      ['Real-time Search', '✓ Native', '✗ Docs only', '✗ Papers only', '✗ Papers only', '✓ Google'],
      ['Citation Quality', '✓ Inline, specific', '✓ Grounded', '✓ Academic', '✓ Rated', 'Partial'],
      ['Chinese Sources', '✗ Limited', '✓ Your docs', '✗', '✗', '✓ Better'],
      ['Price / mo', '$20 / ¥145', 'Free', 'Free / $12', 'Free / $9', '$20 / ¥145'],
      ['Best For', 'General research', 'Own document library', 'Academic lit review', 'Evidence-based', 'Long context analysis'],
    ],
    rows_zh: [
      ['实时搜索', '✓ 原生', '✗ 仅文档', '✗ 仅论文', '✗ 仅论文', '✓ Google'],
      ['引用质量', '✓ 行内精确', '✓ 有据可查', '✓ 学术级', '✓ 已评级', '部分'],
      ['中文来源', '✗ 有限', '✓ 你的文档', '✗', '✗', '✓ 较好'],
      ['月费', '$20 / ¥145', '免费', '免费 / $12', '免费 / $9', '$20 / ¥145'],
      ['适合场景', '通用研究', '自有文档库', '学术文献综述', '循证研究', '长上下文分析'],
    ],
  },
  image: {
    headers_en: ['Feature', 'Midjourney v7', 'Ideogram 2.0', 'DALL-E 4', 'Stable Diffusion', 'Adobe Firefly'],
    headers_zh: ['功能', 'Midjourney v7', 'Ideogram 2.0', 'DALL-E 4', 'Stable Diffusion', 'Adobe Firefly'],
    hl: 1,
    rows_en: [
      ['Output Quality', '★★★★★', '★★★★', '★★★★', '★★★', '★★★★'],
      ['Text in Images', 'Partial', '✓ Best', '✓ Good', 'Partial', '✓ Good'],
      ['Price / mo', '$30 / ¥218', 'Free / $8', 'In ChatGPT Plus', 'Free (self-hosted)', 'In Creative Cloud'],
      ['Ease of Use', '★★★★', '★★★★★', '★★★★★', '★★', '★★★★'],
      ['Best For', 'Artistic quality', 'Text + design', 'ChatGPT workflows', 'Full control', 'Adobe users'],
    ],
    rows_zh: [
      ['输出质量', '★★★★★', '★★★★', '★★★★', '★★★', '★★★★'],
      ['图像内文字', '部分', '✓ 最佳', '✓ 较好', '部分', '✓ 较好'],
      ['月费', '$30 / ¥218', '免费 / $8', '含在ChatGPT Plus', '免费（本地）', '含在Creative Cloud'],
      ['易用性', '★★★★', '★★★★★', '★★★★★', '★★', '★★★★'],
      ['适合场景', '艺术质量', '文字+设计', 'ChatGPT工作流', '完全掌控', 'Adobe用户'],
    ],
  },
  productivity: {
    headers_en: ['Feature', 'Microsoft Copilot', 'Notion AI', 'Otter.ai', 'Fireflies.ai', 'Reclaim.ai'],
    headers_zh: ['功能', 'Microsoft Copilot', 'Notion AI', 'Otter.ai', 'Fireflies.ai', 'Reclaim.ai'],
    hl: 1,
    rows_en: [
      ['Meeting Transcription', '✓ Teams only', '✗', '✓ Best EN', '✓ Multilingual', '✗'],
      ['Doc / Writing AI', '✓ Best', '✓', '✗', '✗', '✗'],
      ['Calendar Intelligence', '✓ Basic', '✗', '✗', '✗', '✓ Best'],
      ['Chinese Support', '✓ Good', 'Partial', '✗ Limited', '✓ Better', '✗'],
      ['Price / mo', '$30 / ¥218', '$10 add-on', '$17 / ¥123', '$18 / ¥131', '$8 / ¥58'],
    ],
    rows_zh: [
      ['会议转录', '✓ 仅Teams', '✗', '✓ 英文最佳', '✓ 多语言', '✗'],
      ['文档/写作AI', '✓ 最佳', '✓', '✗', '✗', '✗'],
      ['日历智能', '✓ 基础', '✗', '✗', '✗', '✓ 最佳'],
      ['中文支持', '✓ 较好', '部分', '✗ 有限', '✓ 较好', '✗'],
      ['月费', '$30 / ¥218', '$10附加', '$17 / ¥123', '$18 / ¥131', '$8 / ¥58'],
    ],
  },
  coding: {
    headers_en: ['Feature', 'Cursor', 'GitHub Copilot', 'Codeium', 'v0 by Vercel', 'Aider'],
    headers_zh: ['功能', 'Cursor', 'GitHub Copilot', 'Codeium', 'v0 by Vercel', 'Aider'],
    hl: 1,
    rows_en: [
      ['Full Codebase Context', '✓', '✗', 'Partial', '✗', 'Partial'],
      ['Multi-file Edit', '✓ Composer', '✗', '✗', '✓ UI focused', '✓ CLI'],
      ['Java / Backend', '✓ Excellent', '✓ Good', '✓ Good', '✗ Frontend only', '✓ Good'],
      ['Free Tier', '✓ Limited', '✓ Limited', '✓ Full free', '✓ Limited', '✓ Open source'],
      ['Price / mo', '$20 / ¥145', '$19 / ¥138', 'Free / $12', '$20 / ¥145', 'Free'],
    ],
    rows_zh: [
      ['全代码库上下文', '✓', '✗', '部分', '✗', '部分'],
      ['多文件编辑', '✓ Composer', '✗', '✗', '✓ 聚焦UI', '✓ CLI'],
      ['Java/后端', '✓ 优秀', '✓ 良好', '✓ 良好', '✗ 仅前端', '✓ 良好'],
      ['免费套餐', '✓ 有限', '✓ 有限', '✓ 完全免费', '✓ 有限', '✓ 开源'],
      ['月费', '$20 / ¥145', '$19 / ¥138', '免费 / $12', '$20 / ¥145', '免费'],
    ],
  },
  voice: {
    headers_en: ['Feature', 'ElevenLabs', 'HeyGen', 'Murf.ai', 'Adobe Enhance', 'Whisper API'],
    headers_zh: ['功能', 'ElevenLabs', 'HeyGen', 'Murf.ai', 'Adobe Enhance', 'Whisper API'],
    hl: 1,
    rows_en: [
      ['Use Case', 'TTS + Cloning', 'Video avatars', 'TTS', 'Audio cleanup', 'Transcription'],
      ['Mandarin Quality', '✓ Good', '✓ Good', 'Partial', '✓ Excellent', '✓ Excellent'],
      ['Voice Cloning', '✓ Best', '✓ Face + voice', '✓ Limited', '✗', '✗'],
      ['Price', '$5–$330/mo', '$29–$89/mo', '$19–$99/mo', 'Free', '$0.006/min'],
      ['Best For', 'Narration, content', 'Video localization', 'E-learning, video', 'Podcast cleanup', 'Developer transcription'],
    ],
    rows_zh: [
      ['使用场景', 'TTS + 声音克隆', '视频数字人', 'TTS', '音频清理', '语音转录'],
      ['普通话质量', '✓ 良好', '✓ 良好', '部分', '✓ 优秀', '✓ 优秀'],
      ['声音克隆', '✓ 最佳', '✓ 面孔+声音', '✓ 有限', '✗', '✗'],
      ['价格', '$5–$330/月', '$29–$89/月', '$19–$99/月', '免费', '$0.006/分钟'],
      ['适合场景', '旁白、内容', '视频本地化', '在线学习、视频', '播客清理', '开发者转录'],
    ],
  },
}

function renderCell(c: string) {
  if (c === '✓') return <span className="chk">✓</span>
  if (c === '✗') return <span className="ex">✗</span>
  if (c.startsWith('✓')) return <><span className="chk">✓</span>{c.slice(1)}</>
  if (c.startsWith('✗')) return <><span className="ex">✗</span>{c.slice(1)}</>
  return c
}

export default function HomePage() {
  const { lang } = useLang()
  const [activeFilter, setActiveFilter] = useState('all')
  const [cmpCat, setCmpCat] = useState('writing')
  const isZh = lang === 'zh'

  const filtered = activeFilter === 'all' ? REVIEWS : REVIEWS.filter(r => r.category === activeFilter)
  const featured = REVIEWS.find(r => r.id === FEATURED_ID) || REVIEWS[0]
  const catCounts = Object.fromEntries(Object.keys(CATS).map(k => [k, REVIEWS.filter(r => r.category === k).length]))
  const tbl = CMP_DATA[cmpCat] || CMP_DATA.writing
  const headers = isZh ? tbl.headers_zh : tbl.headers_en
  const rows = isZh ? tbl.rows_zh : tbl.rows_en

  return (
    <>
      {/* TICKER */}
      <div className="ticker-bar">
        <div className="ticker-badge">{isZh ? '最新评测' : 'New Reviews'}</div>
        <div className="ticker-outer">
          <div className="ticker-track">
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <span key={i}>
                <b>{r[`title_${lang}`].split('—')[0].trim()}</b> — <em>{r.score}/10</em>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <div className="eyebrow-dot" />
              <span>{isZh ? 'AI 工具深度评测 · 亚太职场人专属' : 'AI Tool Reviews · Asia-Pacific Professionals'}</span>
            </div>
            <h1 className="hero-h1">
              <span>{isZh ? '真实测试。' : 'Real tests.'}</span>
              <span className="line-accent">{isZh ? '客观' : 'Honest'}</span>
              <span className="line-outline">{isZh ? '评分。' : 'scores.'}</span>
            </h1>
            <p className="hero-sub">
              {isZh
                ? <>每款工具都经过<strong>实际工作流测试</strong>才发布评测。价格同步标注人民币与新币，结论专为你的工作场景而写。</>
                : <>We use every AI tool before writing a word. Each review includes <strong>hands-on testing</strong>, SGD &amp; CNY pricing, and a verdict built for your actual workflow.</>
              }
            </p>
            <div className="hero-actions">
              <a href="#reviews" className="btn-hero-primary" style={{ cursor: 'pointer' }}>
                {isZh ? '查看所有评测' : 'Browse Reviews'}
              </a>
              <a href="#compare" className="btn-hero-secondary" style={{ cursor: 'pointer' }}>
                {isZh ? '工具对比 →' : 'View Comparisons →'}
              </a>
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <div className="metric-val">{REVIEWS.length}</div>
                <div className="metric-lbl">{isZh ? '已评测工具' : 'Tools Reviewed'}</div>
              </div>
              <div className="hero-metric">
                <div className="metric-val">6</div>
                <div className="metric-lbl">{isZh ? '覆盖品类' : 'Categories'}</div>
              </div>
              <div className="hero-metric">
                <div className="metric-val">2</div>
                <div className="metric-lbl">{isZh ? '支持语言' : 'Languages'}</div>
              </div>
              <div className="hero-metric">
                <div className="metric-val">—</div>
                <div className="metric-lbl">{isZh ? '订阅读者' : 'Subscribers'}</div>
              </div>
            </div>
          </div>

          {/* Featured card */}
          <div className="featured-card" id="featured-card">
            <div className="fc-head">
              <span className="fc-badge">{isZh ? '本周精选' : 'Featured This Week'}</span>
              <span className="fc-date">{featured.date}</span>
            </div>
            <div className="fc-body">
              <div className="fc-tool-name">{featured[`title_${lang}`]}</div>
              <div className="fc-tool-sub">{CATS[featured.category][lang]} · In-depth Review</div>
              <div className="fc-scores">
                <div className="fc-score-box">
                  <div className="fcs-num">{(featured.scores.en / 10).toFixed(1)}</div>
                  <div className="fcs-lbl">{isZh ? '质量' : 'Quality'}</div>
                </div>
                <div className="fc-score-box">
                  <div className="fcs-num">{(featured.scores.cn / 10).toFixed(1)}</div>
                  <div className="fcs-lbl">{isZh ? '速度' : 'Speed'}</div>
                </div>
                <div className="fc-score-box">
                  <div className="fcs-num">{(featured.scores.value / 10).toFixed(1)}</div>
                  <div className="fcs-lbl">{isZh ? '性价比' : 'Value'}</div>
                </div>
              </div>
              <div className="fc-verdict">
                <strong>{isZh ? '结论' : 'Verdict'}:</strong> {featured[`verdict_${lang}`]}
              </div>
            </div>
            <div className="fc-foot">
              <Link href={`/review/${featured.id}`} className="fc-read-link">
                {isZh ? '阅读完整评测 →' : 'Read full review →'}
              </Link>
              <div className="fc-overall">
                {isZh ? '综合' : 'Overall'} <b>{featured.score}</b><sub style={{ fontSize: 11, color: 'var(--ink3)' }}>/10</sub>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER STRIP */}
      <FilterTabs
        activeFilter={activeFilter}
        onFilter={setActiveFilter}
        lang={lang}
        counts={catCounts}
        total={REVIEWS.length}
      />

      {/* PAGE BODY */}
      <div className="page-body">
        <main>
          {/* Reviews Section */}
          <div id="reviews">
            <div className="sec-row">
              <div>
                <span className="sec-label">{isZh ? '所有评测' : 'All Reviews'}</span>
                <span className="sec-count" style={{ marginLeft: 8 }}>
                  {isZh ? `共 ${filtered.length} 篇评测` : `${filtered.length} reviews`}
                </span>
              </div>
            </div>
            <div className="rev-grid">
              {filtered.map(r => (
                <ReviewCard key={r.id} review={r} lang={lang} />
              ))}
            </div>
          </div>

          {/* Comparison Section */}
          <div id="compare">
            <div className="sec-row">
              <span className="sec-label">{isZh ? '主流 AI 工具横向对比' : 'Top AI Tools Compared'}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
              {CMP_TABS.map(key => (
                <button
                  key={key}
                  className={`filter-tab${cmpCat === key ? ' active' : ''}`}
                  onClick={() => setCmpCat(key)}
                  style={{ flexShrink: 0 }}
                >
                  {CATS[key].icon} {CATS[key][lang]}
                </button>
              ))}
            </div>
            <div className="compare-wrap">
              <table className="cmp">
                <thead>
                  <tr>
                    {headers.map((h, i) => (
                      <th key={i} className={i === tbl.hl ? 'hl' : ''}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className={ci === tbl.hl ? 'hl' : ''}>{renderCell(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* SIDEBAR */}
        <aside className="sidebar">
          {/* Newsletter */}
          <div className="nl-card">
            <div className="nl-overline">{isZh ? '每周精选' : 'Weekly Digest'}</div>
            <div className="nl-h" dangerouslySetInnerHTML={{ __html: isZh ? 'AI 工具<br>情报周报' : 'AI Tool<br>Intelligence' }} />
            <p className="nl-p">{isZh ? '每周二发送，新评测与工具动态，中英双语。' : 'New reviews & launches every Tuesday. EN + ZH.'}</p>
            <input className="nl-email" type="email" placeholder="your@email.com" />
            <button className="nl-submit">{isZh ? '免费订阅 →' : 'Subscribe Free →'}</button>
            <div className="nl-legal">{isZh ? '不发垃圾邮件 · 随时退订' : 'No spam · Unsubscribe anytime'}</div>
          </div>

          {/* Changelog sidebar */}
          <ChangelogSidebar lang={lang} />

          {/* Categories */}
          <div className="side-card" id="categories">
            <div className="side-card-head">{isZh ? '浏览分类' : 'Categories'}</div>
            {Object.entries(CATS).map(([key, cat]) => (
              <div
                key={key}
                className="cat-row"
                onClick={() => setActiveFilter(key)}
                style={{ cursor: 'pointer' }}
              >
                <div className="cat-row-left">
                  <span className="cat-icon">{cat.icon}</span>
                  {cat[lang]}
                </div>
                <span className="cat-count-pill">{catCounts[key]}</span>
              </div>
            ))}
          </div>

          {/* Recent Reviews */}
          <div className="side-card">
            <div className="side-card-head">{isZh ? '最新评测' : 'Recent Reviews'}</div>
            {REVIEWS.slice(0, 5).map(r => (
              <Link key={r.id} href={`/review/${r.id}`} className="rec-item" style={{ color: 'inherit' }}>
                <div className="rec-thumb">{r.icon}</div>
                <div>
                  <div className="rec-title">{r[`title_${lang}`]}</div>
                  <div className="rec-meta">{r.date} · {CATS[r.category][lang]}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Sponsor */}
          <div className="spon-card">
            <div className="spon-label">{isZh ? '赞助商' : 'Sponsored'}</div>
            <div className="spon-name">Writesonic</div>
            <p className="spon-desc">AI content platform with native Chinese support. Used by 2M+ professionals.</p>
            <div className="spon-cta">
              {isZh ? '免费试用 · 优惠码 SCORED 享八折 →' : 'Try free · 30% off with code SCORED →'}
            </div>
          </div>
        </aside>
      </div>

      <Footer lang={lang} />
    </>
  )
}
