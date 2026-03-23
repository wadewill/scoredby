'use client'
import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import { useState } from 'react'

export default function Nav() {
  const { lang, setLang } = useLang()
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <nav>
        <Link href="/" className="nav-logo">
          <div className="nav-logomark">
            <svg viewBox="0 0 13 13" fill="none">
              <path d="M6.5 1.5L11 4.2V8.8L6.5 11.5L2 8.8V4.2L6.5 1.5Z" fill="white" />
            </svg>
          </div>
          Scoredby.com
        </Link>
        <ul className="nav-links">
          <li><Link href="/#reviews">{lang === 'zh' ? '评测' : 'Reviews'}</Link></li>
          <li><Link href="/changelog">{lang === 'zh' ? '更新日志' : 'Updates'}</Link></li>
          <li><Link href="/about">{lang === 'zh' ? '关于' : 'About'}</Link></li>
        </ul>
        <div className="nav-right">
          <div className="lang-pill">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'zh' ? 'on' : ''} onClick={() => setLang('zh')}>中文</button>
          </div>
          <button className="btn-digest" onClick={() => setModalOpen(true)}>
            {lang === 'zh' ? '情报周报' : 'Weekly Digest'}
          </button>
        </div>
      </nav>

      {modalOpen && (
        <div className="modal-overlay open" onClick={e => { if (e.target === e.currentTarget) setModalOpen(false) }}>
          <div className="modal-box">
            <button className="modal-close" onClick={() => setModalOpen(false)}>×</button>
            <div className="modal-h">{lang === 'zh' ? 'AI 情报周报' : 'AI Weekly Digest'}</div>
            <p className="modal-p">
              {lang === 'zh'
                ? '每周二发送，新评测 + 工具动态，中英双语。'
                : 'New reviews, tool launches, one honest take — every Tuesday. English and Chinese.'}
            </p>
            <input className="modal-inp" type="email" placeholder="your@email.com" />
            <button className="modal-btn">{lang === 'zh' ? '免费订阅 →' : 'Subscribe Free →'}</button>
            <div className="modal-legal">{lang === 'zh' ? '不发垃圾邮件 · 随时退订' : 'No spam · Unsubscribe anytime'}</div>
          </div>
        </div>
      )}
    </>
  )
}
