import Link from 'next/link'
import { Lang } from '@/context/LangContext'
import { CATS } from '@/data/reviews'

interface Props { lang: Lang }

export default function Footer({ lang }: Props) {
  const isZh = lang === 'zh'
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 15.5, letterSpacing: -.4, display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
            <div className="nav-logomark" style={{ width: 24, height: 24 }}>
              <svg viewBox="0 0 13 13" fill="none" style={{ width: 11, height: 11 }}>
                <path d="M6.5 1.5L11 4.2V8.8L6.5 11.5L2 8.8V4.2L6.5 1.5Z" fill="white" />
              </svg>
            </div>
            Scoredby.com
          </div>
          <p>{isZh ? '专为亚太职场人打造的 AI 工具评测站，每款工具发布前均经过实测。' : 'Honest AI tool reviews for Asia-Pacific professionals. Every tool tested before publishing.'}</p>
        </div>
        <div className="footer-col">
          <h5>{isZh ? '评测' : 'Reviews'}</h5>
          <ul>
            {Object.entries(CATS).map(([key, cat]) => (
              <li key={key}><Link href={`/?cat=${key}`}>{cat[lang]}</Link></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h5>{isZh ? '站点' : 'Site'}</h5>
          <ul>
            <li><Link href="/about">{isZh ? '关于我们' : 'About'}</Link></li>
            <li><Link href="/changelog">{isZh ? '更新日志' : 'Updates'}</Link></li>
            <li><Link href="/privacy">{isZh ? '隐私政策' : 'Privacy Policy'}</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>{isZh ? '联系' : 'Contact'}</h5>
          <ul>
            <li><a href="mailto:hello@scoredby.com">hello@scoredby.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{isZh ? '© 2026 Scoredby.com · 新加坡' : '© 2026 Scoredby.com · Singapore'}</span>
        <span>{isZh ? '独立评测 · 无未公示的付费推广' : 'Independent reviews · No undisclosed paid placements'}</span>
      </div>
    </footer>
  )
}
