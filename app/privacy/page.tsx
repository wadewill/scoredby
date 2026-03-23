'use client'
import { useLang } from '@/context/LangContext'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  const { lang } = useLang()
  const isZh = lang === 'zh'

  return (
    <>
      <div className="page-title-wrap">
        <div className="page-title-inner">
          <h1 className="page-title">{isZh ? '隐私政策' : 'Privacy Policy'}</h1>
          <p className="page-sub">{isZh ? '最后更新：2026年3月' : 'Last updated: March 2026'}</p>
        </div>
      </div>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 40px 80px' }}>
        <div className="prose">
          {isZh ? (
            <>
              <h2>我们收集的信息</h2>
              <p>我们仅收集您主动提供的信息，例如订阅 Newsletter 时的电子邮件地址。</p>
              <h2>Cookie</h2>
              <p>我们使用必要的功能性 Cookie 来改善网站体验。我们不使用跟踪 Cookie 或广告 Cookie。</p>
              <h2>第三方服务</h2>
              <p>我们使用 Vercel 进行托管，使用 Supabase 存储数据。这些服务有各自的隐私政策。</p>
              <h2>联系我们</h2>
              <p>如有隐私相关问题，请发送邮件至 hello@scoredby.com。</p>
            </>
          ) : (
            <>
              <h2>Information we collect</h2>
              <p>We only collect information you actively provide, such as your email address when subscribing to our newsletter.</p>
              <h2>Cookies</h2>
              <p>We use necessary functional cookies to improve the site experience. We do not use tracking or advertising cookies.</p>
              <h2>Third-party services</h2>
              <p>We use Vercel for hosting and Supabase for data storage. These services have their own privacy policies.</p>
              <h2>Contact us</h2>
              <p>For privacy-related questions, please email hello@scoredby.com.</p>
            </>
          )}
        </div>
      </div>
      <Footer lang={lang} />
    </>
  )
}
