'use client'
import { useLang } from '@/context/LangContext'
import Footer from '@/components/Footer'

export default function AboutPage() {
  const { lang } = useLang()
  const isZh = lang === 'zh'

  return (
    <>
      <div className="page-title-wrap">
        <div className="page-title-inner">
          <h1 className="page-title">{isZh ? '关于我们' : 'About Scoredby.com'}</h1>
          <p className="page-sub">
            {isZh
              ? 'AI 工具评测站，专为亚太职场人打造'
              : 'AI tool reviews built for Asia-Pacific professionals'}
          </p>
        </div>
      </div>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 40px 80px' }}>
        <div className="prose">
          {isZh ? (
            <>
              <h2>我们是谁</h2>
              <p>Scoredby.com 是一个独立 AI 工具评测站，面向亚太地区的职场专业人士。我们在新加坡运营，专注于中英双语评测。</p>
              <h2>我们的测试方法</h2>
              <p>每款工具在发布评测前都经过至少两周的实际工作流测试。我们关注真实使用场景：邮件写作、文档处理、代码编辑、会议转录等。</p>
              <p>我们的评分体系包含三个维度：英文质量、中文质量、性价比。综合评分从这三个维度加权得出。</p>
              <h2>独立性声明</h2>
              <p>我们不接受未公示的付费推广。部分链接为联盟链接，我们可能从购买中获得佣金，但这不影响我们的评测结论。</p>
            </>
          ) : (
            <>
              <h2>Who we are</h2>
              <p>Scoredby.com is an independent AI tool review site built for Asia-Pacific professionals. We operate out of Singapore and focus on bilingual (English + Chinese) reviews.</p>
              <h2>Our methodology</h2>
              <p>Every tool goes through at least two weeks of real workflow testing before we publish a review. We focus on real use cases: email writing, document processing, code editing, meeting transcription, and more.</p>
              <p>Our scoring system has three dimensions: English quality, Chinese quality, and value for money. The overall score is a weighted average of these three.</p>
              <h2>Independence</h2>
              <p>We don't accept undisclosed paid placements. Some links are affiliate links and we may earn a commission on purchases, but this doesn't affect our review conclusions.</p>
            </>
          )}
        </div>
      </div>
      <Footer lang={lang} />
    </>
  )
}
