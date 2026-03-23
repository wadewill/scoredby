export interface Review {
  id: string
  date: string
  title_en: string
  title_zh: string
  excerpt_en: string
  excerpt_zh: string
  category: string
  tags: string[]
  score: number
  scores: { en: number; cn: number; value: number }
  verdict_en: string
  verdict_zh: string
  affiliate: string
  icon: string
}

export interface ScoreBreakdownItem {
  label_en: string
  label_zh: string
  val: number
  g?: boolean
}

export interface PricingRow {
  plan: string
  sgd: string
  cny: string
  features_en: string
  features_zh: string
}

export interface ReviewDetail {
  tagline_en: string
  tagline_zh: string
  launched: string
  pricing_en: string
  pricing_zh: string
  website: string
  score_breakdown: ScoreBreakdownItem[]
  pricing_table: PricingRow[]
  pros_en: string[]
  pros_zh: string[]
  cons_en: string[]
  cons_zh: string[]
  overview_en: string
  overview_zh: string
  verdict_en: string
  verdict_zh: string
  who_buy_en: string[]
  who_buy_zh: string[]
  who_skip_en: string[]
  who_skip_zh: string[]
}

export interface Category {
  icon: string
  en: string
  zh: string
  count: number
  color: string
  accent: string
}

export const CATS: Record<string, Category> = {
  writing:      { icon: '✍️', en: 'AI Writing',      zh: 'AI 写作',  count: 5, color: 'blue',   accent: '#1658f3' },
  research:     { icon: '🔍', en: 'AI Research',     zh: 'AI 研究',  count: 5, color: 'teal',   accent: '#0e7490' },
  image:        { icon: '🖼️', en: 'AI Image',        zh: 'AI 图像',  count: 5, color: 'purple', accent: '#6d28d9' },
  productivity: { icon: '📋', en: 'AI Productivity', zh: 'AI 效率',  count: 5, color: 'green',  accent: '#047857' },
  coding:       { icon: '💻', en: 'AI Coding',       zh: 'AI 编程',  count: 5, color: 'amber',  accent: '#b45309' },
  voice:        { icon: '🎙️', en: 'AI Voice',        zh: 'AI 语音',  count: 5, color: 'red',    accent: '#b91c1c' },
}

export const TAGS_MAP: Record<string, { en: string; zh: string; cls: string }> = {
  best:        { en: 'Best Pick',    zh: '最佳选择', cls: 'green'  },
  recommended: { en: 'Recommended', zh: '推荐',      cls: 'blue'   },
  pricey:      { en: 'Pricey',      zh: '价格偏高',  cls: 'red'    },
  new:         { en: 'New',         zh: '新工具',    cls: 'amber'  },
  caution:     { en: 'Caution',     zh: '谨慎选择',  cls: 'red'    },
}

export const REVIEWS: Review[] = [
  { id: 'claude4', date: 'Mar 18, 2026',
    title_en: 'Claude 4 — The Writing AI That Gets Context',
    title_zh: 'Claude 4 — 最懂上下文的写作 AI',
    excerpt_en: 'Tested across 40 real tasks in English and Chinese. Strongest at long documents, email drafting, and maintaining tone consistency over thousands of words.',
    excerpt_zh: '覆盖40项真实任务中英双语测试。长文档写作、邮件起草及大篇幅语气一致性表现最佳。',
    category: 'writing', tags: ['best'], score: 9.4, scores: { en: 96, cn: 91, value: 88 },
    verdict_en: 'Best overall writing AI for bilingual professionals in 2026.',
    verdict_zh: '2026年双语职场人综合最佳写作 AI，表现领先同类。',
    affiliate: '#', icon: '✍️' },

  { id: 'chatgptplus', date: 'Mar 8, 2026',
    title_en: 'ChatGPT Plus — Versatile but No Longer #1 for Writing',
    title_zh: 'ChatGPT Plus — 全能却已不再是写作第一',
    excerpt_en: 'Best plugin ecosystem and strongest for coding tasks. Writing quality has been overtaken by Claude 4 and Gemini. Still the default choice for most users.',
    excerpt_zh: '插件生态最丰富，编程任务最出色，但纯写作质量已被 Claude 4 和 Gemini 超越。仍是大多数用户的默认选择。',
    category: 'writing', tags: [], score: 8.6, scores: { en: 88, cn: 75, value: 82 },
    verdict_en: 'Best for coding and plugins. Pure writing quality no longer market-leading.',
    verdict_zh: '编程与插件最佳，纯写作已不再领先市场。',
    affiliate: '#', icon: '🤖' },

  { id: 'perplexity', date: 'Mar 15, 2026',
    title_en: 'Perplexity Pro — AI Search Actually Worth Paying For',
    title_zh: 'Perplexity Pro — 真正值得付费的 AI 搜索',
    excerpt_en: 'Real-time web search with inline citations. Far more reliable than ChatGPT for current events. Unlimited searches on Pro easily justify the $20/mo cost.',
    excerpt_zh: '支持实时网页搜索并附带引用来源，时事查询远比 ChatGPT 可靠。Pro 无限搜索，$20/月完全物有所值。',
    category: 'research', tags: ['recommended'], score: 8.9, scores: { en: 93, cn: 72, value: 90 },
    verdict_en: 'Top pick for research-heavy work. Weaker on Chinese-language tasks.',
    verdict_zh: '研究类工作流首选，中文任务能力相对较弱。',
    affiliate: '#', icon: '🔍' },

  { id: 'gemini', date: 'Mar 5, 2026',
    title_en: 'Gemini 1.5 Pro — The Multimodal Research Powerhouse',
    title_zh: 'Gemini 1.5 Pro — 多模态研究的实力选手',
    excerpt_en: 'One million token context window is genuinely useful for analysing long documents. Google Search integration makes it uniquely strong for current research.',
    excerpt_zh: '百万 token 上下文窗口对长文档分析有真实价值。Google 搜索集成让它在时事研究上独树一帜。',
    category: 'research', tags: ['recommended'], score: 8.7, scores: { en: 90, cn: 78, value: 85 },
    verdict_en: 'Unique long-context strength and Google Search integration set it apart.',
    verdict_zh: '超长上下文与 Google 搜索集成是其核心差异化优势。',
    affiliate: '#', icon: '🔬' },

  { id: 'midjourney', date: 'Mar 10, 2026',
    title_en: 'Midjourney v7 — Still the Gold Standard for Images',
    title_zh: 'Midjourney v7 — 图像 AI 的标杆仍未动摇',
    excerpt_en: 'Unmatched output quality for professionals. The new web interface finally removes the Discord dependency that frustrated many users.',
    excerpt_zh: '专业图像输出质量无出其右。新版网页界面终于抛弃了 Discord，令人如释重负。',
    category: 'image', tags: ['pricey'], score: 9.1, scores: { en: 95, cn: 79, value: 62 },
    verdict_en: 'Best image AI for professionals, but pricey for casual creators.',
    verdict_zh: '职业创作者最佳图像 AI，休闲用户需慎重考虑定价。',
    affiliate: '#', icon: '🖼️' },

  { id: 'dalle4', date: 'Feb 28, 2026',
    title_en: 'DALL-E 4 — Best for ChatGPT-Native Workflows',
    title_zh: 'DALL-E 4 — ChatGPT 集成最顺滑的图像 AI',
    excerpt_en: 'Major quality jump from DALL-E 3. Text rendering in images is now genuinely accurate. Still trails Midjourney on artistic quality but beats it on accessibility.',
    excerpt_zh: '相比 DALL-E 3 质量大幅提升，图像内文字渲染已相当准确。艺术质感仍不及 Midjourney，但易用性更胜一筹。',
    category: 'image', tags: [], score: 8.3, scores: { en: 85, cn: 80, value: 84 },
    verdict_en: 'Best choice if you already pay for ChatGPT Plus. Not worth switching from Midjourney.',
    verdict_zh: '已订阅 ChatGPT Plus 的用户最佳图像选择，不建议从 Midjourney 迁移。',
    affiliate: '#', icon: '🎨' },

  { id: 'notionai', date: 'Mar 12, 2026',
    title_en: 'Notion AI — Useful Only If You Live in Notion',
    title_zh: 'Notion AI — 只有重度 Notion 用户才值得',
    excerpt_en: 'Best when you already use Notion daily. Adds real value to notes and docs. Weaker as a standalone AI writing tool compared to dedicated alternatives.',
    excerpt_zh: '已经重度依赖 Notion 的用户收益显著，作为独立写作 AI 性能弱于专用竞品。',
    category: 'productivity', tags: [], score: 8.2, scores: { en: 85, cn: 68, value: 80 },
    verdict_en: 'Great add-on if Notion is your primary workspace. Skip it otherwise.',
    verdict_zh: '主力工作台是 Notion 则值得开启，否则不必为此付费。',
    affiliate: '#', icon: '📋' },

  { id: 'otter', date: 'Feb 22, 2026',
    title_en: 'Otter.ai — Best AI Meeting Assistant for English Calls',
    title_zh: 'Otter.ai — 英文会议 AI 助手的首选',
    excerpt_en: 'Transcription accuracy for English is exceptional. Real-time captions, auto-summaries, and action item detection work reliably. Chinese support remains limited.',
    excerpt_zh: '英文转录精准度极高，实时字幕、自动摘要和行动项识别均表现良好。中文支持仍然有限。',
    category: 'productivity', tags: ['recommended'], score: 8.5, scores: { en: 94, cn: 45, value: 78 },
    verdict_en: 'Excellent for English-only teams. Limited value for Chinese-speaking workflows.',
    verdict_zh: '英语团队极佳，中文工作流价值有限。',
    affiliate: '#', icon: '📝' },

  { id: 'cursor', date: 'Mar 3, 2026',
    title_en: 'Cursor — The AI Code Editor Taking Over Dev Teams',
    title_zh: 'Cursor — 正在席卷开发团队的 AI 代码编辑器',
    excerpt_en: 'Full codebase context makes it far more powerful than GitHub Copilot for large projects. Tab autocomplete is addictive and the chat mode handles complex refactors.',
    excerpt_zh: '全代码库上下文让它在大型项目中远超 GitHub Copilot。Tab 自动补全令人上瘾，聊天模式可处理复杂重构任务。',
    category: 'coding', tags: ['best'], score: 9.2, scores: { en: 95, cn: 88, value: 85 },
    verdict_en: 'The best AI coding tool for professional developers working on real codebases.',
    verdict_zh: '处理真实代码库的职业开发者的最佳 AI 编程工具。',
    affiliate: '#', icon: '💻' },

  { id: 'copilot', date: 'Feb 18, 2026',
    title_en: 'GitHub Copilot — Solid but Cursor Is Catching Up Fast',
    title_zh: 'GitHub Copilot — 稳健可靠，但 Cursor 正快速赶超',
    excerpt_en: 'Deep GitHub integration and enterprise security make it the safe enterprise choice. Inline suggestions remain excellent. Lacks full codebase context that Cursor offers.',
    excerpt_zh: '深度 GitHub 集成与企业级安全是其企业场景优势。行内代码建议依然出色，但缺乏 Cursor 的全代码库上下文能力。',
    category: 'coding', tags: [], score: 8.4, scores: { en: 88, cn: 82, value: 80 },
    verdict_en: 'Default choice for enterprise teams. Individual developers should try Cursor first.',
    verdict_zh: '企业团队的默认选择，个人开发者建议先试试 Cursor。',
    affiliate: '#', icon: '🐙' },

  { id: 'elevenlabs', date: 'Mar 1, 2026',
    title_en: 'ElevenLabs — Best AI Voice Generation, Full Stop',
    title_zh: 'ElevenLabs — 毫无疑问的 AI 语音生成第一',
    excerpt_en: 'Most realistic voice cloning and text-to-speech on the market. 29 languages including Mandarin. The quality gap between ElevenLabs and competitors is still enormous.',
    excerpt_zh: '市场上最逼真的声音克隆与文字转语音，支持包括普通话在内的 29 种语言，与竞品的质量差距仍然显著。',
    category: 'voice', tags: ['best'], score: 9.3, scores: { en: 96, cn: 88, value: 80 },
    verdict_en: 'No close second for voice quality. Essential for content creators and localisation teams.',
    verdict_zh: '语音质量无出其右，内容创作者与本地化团队的必备工具。',
    affiliate: '#', icon: '🔊' },

  { id: 'whisper', date: 'Feb 14, 2026',
    title_en: 'OpenAI Whisper API — Cheapest Accurate Transcription',
    title_zh: 'OpenAI Whisper API — 最实惠的精准语音转录',
    excerpt_en: 'The open-source model powering most transcription apps. Direct API access costs just $0.006/min. Supports 99 languages with strong Mandarin accuracy.',
    excerpt_zh: '驱动大多数转录应用的开源模型。直接调用 API 仅需 $0.006/分钟，支持 99 种语言，普通话转录准确度优秀。',
    category: 'voice', tags: ['recommended'], score: 8.6, scores: { en: 91, cn: 89, value: 97 },
    verdict_en: 'Best-value transcription API for developers. Not a consumer-facing product.',
    verdict_zh: '面向开发者的最高性价比转录 API，非普通消费者产品。',
    affiliate: '#', icon: '🎤' },

  { id: 'jasper', date: 'Feb 10, 2026',
    title_en: 'Jasper AI — Marketing Copy Machine, But at a Cost',
    title_zh: 'Jasper AI — 营销文案利器，但代价不菲',
    excerpt_en: 'Purpose-built for marketing teams with brand voice control, campaign templates, and integrations into HubSpot and Salesforce. Individual writers will find it overpriced versus Claude or ChatGPT.',
    excerpt_zh: '专为营销团队打造，具备品牌声调控制、营销活动模板，以及与 HubSpot、Salesforce 的集成。对个人写手而言，相比 Claude 或 ChatGPT 价格偏高。',
    category: 'writing', tags: ['pricey'], score: 7.8, scores: { en: 82, cn: 38, value: 55 },
    verdict_en: 'Worth it for marketing teams managing brand consistency at scale. Overkill for individuals.',
    verdict_zh: '对需要大规模维护品牌一致性的营销团队有价值，个人用户大材小用。',
    affiliate: '#', icon: '✍️' },

  { id: 'writesonic', date: 'Feb 5, 2026',
    title_en: 'Writesonic — Best Budget Option for Bilingual Marketing',
    title_zh: 'Writesonic — 双语营销的最佳预算选择',
    excerpt_en: 'Strongest Chinese support among dedicated writing tools. Templates cover 100+ use cases. Quality ceiling lower than Claude but pricing is significantly more accessible for small teams.',
    excerpt_zh: '专用写作工具中中文支持最强。模板涵盖100多种使用场景。质量上限低于 Claude，但定价对小团队更友好。',
    category: 'writing', tags: ['recommended'], score: 7.9, scores: { en: 78, cn: 82, value: 88 },
    verdict_en: 'Best value bilingual writing tool for SMBs. Power users will outgrow it quickly.',
    verdict_zh: '中小企业最高性价比的双语写作工具，高级用户会很快超出其能力上限。',
    affiliate: '#', icon: '📝' },

  { id: 'copyai', date: 'Jan 28, 2026',
    title_en: 'Copy.ai — Workflow Automation More Than Writing',
    title_zh: 'Copy.ai — 比写作工具更像工作流自动化平台',
    excerpt_en: 'Pivoted hard toward AI workflow automation in 2025. The writing quality is solid but not exceptional. Where it wins is stringing tasks together: research → draft → format → publish.',
    excerpt_zh: '2025年大幅转型为 AI 工作流自动化平台。写作质量扎实但不突出。它的优势在于串联任务：研究→起草→格式化→发布。',
    category: 'writing', tags: [], score: 7.6, scores: { en: 76, cn: 62, value: 74 },
    verdict_en: 'Best for teams who want to automate content pipelines, not just write better.',
    verdict_zh: '适合想自动化内容流水线而非单纯提升写作质量的团队。',
    affiliate: '#', icon: '⚙️' },

  { id: 'notebooklm', date: 'Jan 20, 2026',
    title_en: "NotebookLM — Google's Research Tool That Actually Works",
    title_zh: 'NotebookLM — 谷歌这次做对了的研究工具',
    excerpt_en: 'Upload your own documents and query them with grounded, cited answers. The Audio Overview feature that turns papers into podcasts is genuinely novel. Still limited to your uploaded sources.',
    excerpt_zh: '上传自己的文档并获得有据可查的回答。将论文转化为播客的 Audio Overview 功能确实新颖。目前仍限于你上传的来源。',
    category: 'research', tags: ['new'], score: 8.4, scores: { en: 88, cn: 72, value: 95 },
    verdict_en: 'Exceptional for deep-diving your own document library. Useless for general web research.',
    verdict_zh: '深入研究自有文档库时表现出色。对通用网络研究毫无用处。',
    affiliate: '#', icon: '📚' },

  { id: 'elicit', date: 'Jan 15, 2026',
    title_en: 'Elicit — The Academic Research Tool Worth Knowing',
    title_zh: 'Elicit — 值得了解的学术研究利器',
    excerpt_en: 'Searches and summarises academic papers with remarkable accuracy. Built specifically for literature reviews and systematic research. Not useful for general web search or business tasks.',
    excerpt_zh: '以出色的准确性搜索和总结学术论文。专为文献综述和系统性研究设计。不适用于通用网络搜索或商业任务。',
    category: 'research', tags: [], score: 8.1, scores: { en: 91, cn: 55, value: 86 },
    verdict_en: 'Best academic research tool available. Narrow use case but excellent within it.',
    verdict_zh: '现有最佳学术研究工具。使用场景较窄，但在其范围内表现极为出色。',
    affiliate: '#', icon: '🎓' },

  { id: 'consensus', date: 'Jan 8, 2026',
    title_en: 'Consensus — AI Search Built on Scientific Papers',
    title_zh: 'Consensus — 基于科学论文的 AI 搜索引擎',
    excerpt_en: 'Searches 200M+ research papers and synthesises findings with evidence ratings. Ideal for healthcare, science, and policy professionals who need cited claims. Chinese paper coverage is thin.',
    excerpt_zh: '搜索2亿多篇研究论文并附带证据评级综合研究发现。适合需要有据可查结论的医疗、科学和政策从业者。中文论文覆盖较薄弱。',
    category: 'research', tags: [], score: 7.9, scores: { en: 89, cn: 42, value: 84 },
    verdict_en: 'Excellent for evidence-based research in English. Limited utility if you work primarily in Chinese.',
    verdict_zh: '英文循证研究极佳，主要用中文工作的用户价值有限。',
    affiliate: '#', icon: '🔬' },

  { id: 'stableai', date: 'Dec 20, 2025',
    title_en: 'Stable Diffusion 3.5 — Power for Those Who Know How',
    title_zh: 'Stable Diffusion 3.5 — 行家才能驾驭的强大工具',
    excerpt_en: "Open-source and self-hostable, so there's no usage cost beyond compute. Quality has caught up to commercial tools on photorealism. The barrier is setup complexity and prompt engineering knowledge.",
    excerpt_zh: '开源且可自托管，除算力外无使用费用。写实主义质量已追上商业工具。门槛在于安装复杂度和提示词工程知识。',
    category: 'image', tags: [], score: 8.0, scores: { en: 88, cn: 85, value: 92 },
    verdict_en: 'Best choice for technically capable users who want full control and zero ongoing cost.',
    verdict_zh: '适合想要完全掌控且零持续成本的技术型用户的最佳选择。',
    affiliate: '#', icon: '🎨' },

  { id: 'ideogram', date: 'Dec 12, 2025',
    title_en: 'Ideogram 2.0 — The Best AI Tool for Text in Images',
    title_zh: 'Ideogram 2.0 — 图像内文字渲染最佳 AI 工具',
    excerpt_en: 'Solves the problem every other image AI struggles with: accurate text rendering inside images. Logos, infographics, posters with readable copy — Ideogram handles these better than Midjourney or DALL-E.',
    excerpt_zh: '解决了几乎所有图像 AI 都在挣扎的问题：图像内准确文字渲染。Logo、信息图、带可读文案的海报——Ideogram 在这些方面优于 Midjourney 或 DALL-E。',
    category: 'image', tags: ['recommended'], score: 8.5, scores: { en: 90, cn: 83, value: 88 },
    verdict_en: 'The tool to reach for when text inside your image actually needs to be readable.',
    verdict_zh: '当你的图像内文字需要真正可读时，这是首选工具。',
    affiliate: '#', icon: '🖼️' },

  { id: 'adobefirefly', date: 'Dec 5, 2025',
    title_en: 'Adobe Firefly — Best for Teams Already in Creative Cloud',
    title_zh: 'Adobe Firefly — Creative Cloud 用户的最佳图像 AI',
    excerpt_en: "Deep Photoshop and Illustrator integration makes it invisible overhead for Adobe shops. The Generative Fill feature alone justifies the subscription. Standalone quality doesn't justify the CC price.",
    excerpt_zh: '深度融入 Photoshop 和 Illustrator，对 Adobe 用户几乎无额外成本。仅创意填充功能就足以证明订阅价值。作为独立工具，质量无法支撑 CC 的价格。',
    category: 'image', tags: [], score: 8.1, scores: { en: 85, cn: 78, value: 72 },
    verdict_en: "Compelling if you're already paying for Creative Cloud. No reason to subscribe just for Firefly.",
    verdict_zh: '已订阅 Creative Cloud 的用户来说很有吸引力。不建议仅为 Firefly 单独订阅。',
    affiliate: '#', icon: '🔥' },

  { id: 'fireflies', date: 'Nov 28, 2025',
    title_en: 'Fireflies.ai — Better Than Otter for Multilingual Teams',
    title_zh: 'Fireflies.ai — 多语言团队比 Otter 更优的选择',
    excerpt_en: "Supports 60+ languages in the same meeting, making it genuinely useful for Asia-Pacific teams where English and Chinese mix. Summaries are more structured than Otter's. Pricing scales awkwardly.",
    excerpt_zh: '支持同一会议中60多种语言，对中英文混用的亚太团队有真实价值。摘要比 Otter 更有结构。价格阶梯不够流畅。',
    category: 'productivity', tags: [], score: 8.3, scores: { en: 88, cn: 78, value: 75 },
    verdict_en: 'Better than Otter for mixed-language Asia-Pacific meetings. Weaker for English-only teams.',
    verdict_zh: '在中英混用的亚太会议场景中优于 Otter。纯英文团队体验不如 Otter。',
    affiliate: '#', icon: '🔥' },

  { id: 'microsoftcopilot', date: 'Nov 20, 2025',
    title_en: 'Microsoft Copilot 365 — Transformative If You Live in Office',
    title_zh: 'Microsoft Copilot 365 — 深度 Office 用户的变革工具',
    excerpt_en: 'If your work runs through Word, Excel, PowerPoint, and Teams, Copilot 365 is the most impactful AI add-on available. Excel formula generation and PowerPoint auto-drafting alone save hours weekly.',
    excerpt_zh: '如果你的工作流经 Word、Excel、PowerPoint 和 Teams，Copilot 365 是最具影响力的 AI 插件。仅 Excel 公式生成和 PowerPoint 自动起草就能每周节省数小时。',
    category: 'productivity', tags: ['recommended'], score: 8.7, scores: { en: 90, cn: 82, value: 76 },
    verdict_en: 'Strongest AI productivity tool for Microsoft 365 users. $30/seat is steep but justifiable.',
    verdict_zh: 'Microsoft 365 用户最强 AI 生产力工具。$30/席位价格较高但可以合理化。',
    affiliate: '#', icon: '📊' },

  { id: 'reclaim', date: 'Nov 12, 2025',
    title_en: "Reclaim.ai — The AI Scheduler That Actually Protects Your Time",
    title_zh: 'Reclaim.ai — 真正保护你时间的 AI 日程管理工具',
    excerpt_en: "Automatically blocks focus time, reschedules tasks around meetings, and defends calendar priorities. The best tool we've tested for professionals whose calendar is a battlefield.",
    excerpt_zh: '自动屏蔽专注时间，围绕会议重新安排任务，并维护日历优先级。对日历形同战场的职场人而言，这是我们测试过的最佳工具。',
    category: 'productivity', tags: ['new'], score: 8.2, scores: { en: 85, cn: 60, value: 82 },
    verdict_en: 'Genuinely useful for knowledge workers with fragmented calendars. No Chinese interface.',
    verdict_zh: '对日历碎片化的知识工作者真实有用。无中文界面。',
    affiliate: '#', icon: '📅' },

  { id: 'codeium', date: 'Nov 5, 2025',
    title_en: 'Codeium — The Free GitHub Copilot Alternative',
    title_zh: 'Codeium — 免费的 GitHub Copilot 替代品',
    excerpt_en: "Free tier is genuinely competitive with Copilot's paid version for autocomplete. Supports 70+ languages and all major IDEs. No full codebase context like Cursor, but hard to beat at $0.",
    excerpt_zh: '免费版在代码补全上真实可与 Copilot 付费版竞争。支持70多种语言和所有主流 IDE。没有 Cursor 那样的全代码库上下文，但以0元的价格难以超越。',
    category: 'coding', tags: [], score: 8.0, scores: { en: 85, cn: 80, value: 97 },
    verdict_en: 'Best free coding AI available. Upgrade path to paid is smooth but not necessary for most.',
    verdict_zh: '现有最佳免费编程 AI。付费升级路径顺畅，但大多数人并不必要。',
    affiliate: '#', icon: '💻' },

  { id: 'v0', date: 'Oct 28, 2025',
    title_en: 'v0 by Vercel — AI That Generates Production-Ready UI',
    title_zh: 'v0 by Vercel — 生成生产级 UI 的 AI',
    excerpt_en: 'Describe a UI component and get clean React + Tailwind code back instantly. Output quality is high enough to ship directly in many cases. Limited to frontend; backend logic needs other tools.',
    excerpt_zh: '描述一个 UI 组件，立即获得整洁的 React + Tailwind 代码。在很多情况下输出质量足以直接上线。仅限前端，后端逻辑需要其他工具。',
    category: 'coding', tags: ['recommended'], score: 8.6, scores: { en: 92, cn: 75, value: 86 },
    verdict_en: 'Best AI tool for frontend developers who want shippable UI components fast.',
    verdict_zh: '想要快速获得可上线 UI 组件的前端开发者的最佳 AI 工具。',
    affiliate: '#', icon: '🎨' },

  { id: 'aiderdev', date: 'Oct 20, 2025',
    title_en: 'Aider — Terminal-Based AI Coding for Power Users',
    title_zh: 'Aider — 面向高级用户的终端 AI 编程工具',
    excerpt_en: 'Open-source CLI tool that connects directly to GPT-4o or Claude for pair programming in the terminal. Steeper learning curve than Cursor but more configurable. Zero vendor lock-in.',
    excerpt_zh: '开源 CLI 工具，直接连接 GPT-4o 或 Claude 在终端进行结对编程。学习曲线比 Cursor 陡，但可配置性更高。零供应商锁定。',
    category: 'coding', tags: [], score: 7.8, scores: { en: 86, cn: 72, value: 94 },
    verdict_en: "Best for developers who want full control and hate GUI tools. Not beginner-friendly.",
    verdict_zh: '适合想要完全控制且不喜欢 GUI 工具的开发者。对初学者不友好。',
    affiliate: '#', icon: '⌨️' },

  { id: 'murf', date: 'Oct 12, 2025',
    title_en: 'Murf.ai — Best Studio-Quality TTS for Video Creators',
    title_zh: 'Murf.ai — 视频创作者的最佳录音室级文字转语音',
    excerpt_en: '120+ voices across 20 languages with fine-grained pitch, pause, and emphasis controls. Mandarin voice quality is good but accented. Popular with YouTube creators and e-learning developers.',
    excerpt_zh: '20种语言120多个声音，具备精细的音调、停顿和重音控制。普通话语音质量不错但有口音。深受 YouTube 创作者和在线学习开发者欢迎。',
    category: 'voice', tags: [], score: 8.2, scores: { en: 88, cn: 72, value: 76 },
    verdict_en: 'Best polished TTS for video and e-learning content. ElevenLabs beats it on naturalness.',
    verdict_zh: '视频和在线学习内容最精良的 TTS。自然度方面 ElevenLabs 仍胜出。',
    affiliate: '#', icon: '🎬' },

  { id: 'heygen', date: 'Oct 5, 2025',
    title_en: 'HeyGen — AI Video Avatars That Are Actually Usable',
    title_zh: 'HeyGen — 真正可用的 AI 视频数字人',
    excerpt_en: 'Clone your face and voice to create talking-head videos in 40+ languages including Mandarin. Quality has jumped dramatically in 2025. Pricing is per-minute, which adds up for high-volume use.',
    excerpt_zh: '克隆你的面孔和声音，用40多种语言（包括普通话）制作讲述视频。2025年质量大幅提升。按分钟计费，高频使用成本累积明显。',
    category: 'voice', tags: ['new'], score: 8.4, scores: { en: 86, cn: 88, value: 70 },
    verdict_en: 'Best AI avatar tool for Asia-Pacific creators who need Mandarin video at scale.',
    verdict_zh: '需要大规模普通话视频的亚太创作者的最佳 AI 数字人工具。',
    affiliate: '#', icon: '🎥' },

  { id: 'adobe_enhance', date: 'Sep 25, 2025',
    title_en: 'Adobe Podcast Enhance — Fix Bad Audio in One Click',
    title_zh: 'Adobe Podcast Enhance — 一键修复音频质量',
    excerpt_en: 'Free tool that removes background noise and enhances voice clarity with one upload. Tested on recordings from coffee shops, moving cars, and cheap headsets. Results are consistently impressive.',
    excerpt_zh: '免费工具，一次上传即可消除背景噪音并增强语音清晰度。在咖啡店、行驶中的汽车和廉价耳机录音上进行了测试，效果始终令人印象深刻。',
    category: 'voice', tags: ['recommended'], score: 8.7, scores: { en: 92, cn: 90, value: 99 },
    verdict_en: 'Free, fast, and genuinely impressive. One of the best free AI tools of the year.',
    verdict_zh: '免费、快速、效果真实出色。年度最佳免费 AI 工具之一。',
    affiliate: '#', icon: '🎙️' },
]

export const REVIEW_DETAILS: Record<string, ReviewDetail> = {
  claude4: {
    tagline_en: 'Anthropic · AI Writing Assistant',
    tagline_zh: 'Anthropic · AI 写作助手',
    launched: 'Feb 2026',
    pricing_en: 'Free / $20 mo / $30 mo',
    pricing_zh: '免费 / $20/月 / $30/月',
    website: 'claude.ai',
    score_breakdown: [
      { label_en: 'Writing Quality', label_zh: '写作质量',   val: 96 },
      { label_en: 'Chinese Output',  label_zh: '中文输出',   val: 91, g: true },
      { label_en: 'Context Window',  label_zh: '上下文长度', val: 92, g: true },
      { label_en: 'Speed',           label_zh: '响应速度',   val: 78 },
      { label_en: 'Value for Money', label_zh: '性价比',     val: 88 },
    ],
    pricing_table: [
      { plan: 'Free', sgd: '$0',  cny: '¥0',   features_en: 'Basic access, limited messages',              features_zh: '基础访问，有消息次数限制' },
      { plan: 'Pro',  sgd: '$27', cny: '¥145', features_en: '200K context, priority access, Projects',     features_zh: '200K上下文，优先访问，Projects功能' },
      { plan: 'Team', sgd: '$34', cny: '¥186', features_en: 'Per seat, team sharing, admin tools',         features_zh: '按席位计费，团队共享，管理工具' },
    ],
    pros_en: [
      'Best-in-class long document coherence — tested 50K-word drafts without losing thread',
      'Chinese writing quality is genuinely competitive, not just passable',
      'Projects feature lets you maintain persistent context across sessions',
      '200K token window handles full legal contracts, research papers, entire codebases',
      'Tone matching across styles is noticeably better than GPT-4o',
    ],
    pros_zh: [
      '长文档连贯性最佳——实测5万字草稿不失去主线',
      '中文写作质量真实具有竞争力，绝非仅仅过关',
      'Projects 功能可跨会话保持上下文',
      '200K token 窗口可处理完整法律合同、研究论文、整个代码库',
      '文风匹配能力明显优于 GPT-4o',
    ],
    cons_en: [
      'No real-time web search in base product (requires integrations)',
      'Slower response speed than GPT-4o on average — noticeable on long outputs',
      'Image generation not built-in; relies on third-party tools',
      'API pricing is steeper than competitors for high-volume enterprise use',
    ],
    cons_zh: [
      '基础产品无实时网络搜索（需要集成第三方）',
      '平均响应速度慢于 GPT-4o，长输出时尤为明显',
      '不内置图像生成，需借助第三方工具',
      '高频企业级 API 使用定价高于竞品',
    ],
    overview_en: `<h2>What we tested</h2><p>We put Claude 4 through 40 structured tasks across six weeks — professional emails, long-form articles, bilingual translation, contract redlining, code documentation, and customer-facing copy. The goal wasn't to cherry-pick impressive outputs; it was to find the failure modes.</p><p>The short version: Claude 4 is the tool we'd actually recommend for anyone whose job involves writing more than a few hundred words a day.</p><h2>Writing quality</h2><p>On English prose, Claude 4 is the most consistent large model we've tested. The ceiling is slightly lower than GPT-4o's peak; the floor is considerably higher.</p><blockquote>When we asked it to rewrite the same 800-word investor update in five different registers, it nailed four of five on the first pass. The LinkedIn version needed a second prompt to strip out the corporate hedging.</blockquote><p>For long-form work specifically, the advantage is real and measurable. We gave it a 40,000-word product spec and asked it to write an executive summary. It correctly identified the three most commercially significant points, none of which were explicitly flagged in the document.</p><h2>Chinese language performance</h2><p>Claude 4's Chinese output has closed the gap with its English quality significantly since Claude 3. It doesn't write like a native — there's still a slight foreignness in rhythm — but it's past the threshold where you'd need to rewrite the whole thing before sending it to a client.</p><h2>Where it struggles</h2><p>Speed is a real issue on long outputs. Where GPT-4o will stream a 2,000-word article in roughly 45 seconds, Claude 4 takes closer to 90. The lack of native web search is a genuine gap if research is part of your workflow.</p>`,
    overview_zh: `<h2>我们的测试方法</h2><p>我们在六周内对 Claude 4 进行了40项结构化任务测试——专业邮件、长篇文章、双语翻译、合同审阅、代码文档和面向客户的文案。目标不是挑选出色的输出，而是找出失败模式。</p><p>简而言之：Claude 4 是我们会真正推荐给每天需要写超过几百字的人的工具。</p><h2>写作质量</h2><p>在英文写作方面，Claude 4 是我们测试过的最稳定的大型模型。上限略低，下限要高得多。</p><blockquote>当我们要求它将同一篇800字的投资人更新改写成五种不同风格时，它第一次就搞定了五个中的四个。LinkedIn版本需要第二次提示才去掉了企业化的模糊措辞。</blockquote><h2>中文表现</h2><p>Claude 4 的中文输出质量与 Claude 3 相比已大幅缩小了与英文的差距。它写起来还不像母语者，但已经越过了发给客户前需要整体重写的门槛。</p><h2>不足之处</h2><p>长输出时速度是个真实问题。GPT-4o生成一篇2000字文章约需45秒，Claude 4需要接近90秒。缺乏原生网络搜索是个真实的差距。</p>`,
    verdict_en: `Claude 4 is the best AI writing tool available for professionals who produce significant volumes of text in both English and Chinese. <strong>The main reasons not to choose it: you need native web search, you prioritise speed over quality, or you're primarily a developer who lives in the ChatGPT plugin ecosystem.</strong>`,
    verdict_zh: `对于大量产出中英文内容的职场专业人士，Claude 4 是目前最佳的 AI 写作工具。<strong>不选它的主要理由：你需要原生网络搜索、你更看重速度而非质量，或者你主要是个生活在 ChatGPT 插件生态中的开发者。</strong>`,
    who_buy_en: ['Bilingual content creators', 'Long-form writers and journalists', 'Consultants who write client deliverables', 'Legal and compliance teams', 'Anyone replacing a copywriter'],
    who_buy_zh: ['双语内容创作者', '长篇写作者和记者', '撰写客户交付物的顾问', '法律和合规团队', '任何需要替代文案写手的人'],
    who_skip_en: ['Developers needing real-time data pipelines', 'Users who rely on ChatGPT plugins', 'Teams prioritising raw speed over quality', 'Casual users who write < 500 words/day'],
    who_skip_zh: ['需要实时数据管道的开发者', '依赖 ChatGPT 插件的用户', '把速度优先于质量的团队', '每天写不到500字的轻度用户'],
  },

  perplexity: {
    tagline_en: 'Perplexity AI · AI Search Engine',
    tagline_zh: 'Perplexity AI · AI 搜索引擎',
    launched: 'Jan 2023 · Pro: Aug 2023',
    pricing_en: 'Free / $20 mo',
    pricing_zh: '免费 / $20/月',
    website: 'perplexity.ai',
    score_breakdown: [
      { label_en: 'Search Accuracy',  label_zh: '搜索准确性', val: 93, g: true },
      { label_en: 'Citation Quality', label_zh: '引用质量',   val: 91, g: true },
      { label_en: 'Chinese Tasks',    label_zh: '中文任务',   val: 72 },
      { label_en: 'Speed',            label_zh: '响应速度',   val: 88, g: true },
      { label_en: 'Value for Money',  label_zh: '性价比',     val: 90, g: true },
    ],
    pricing_table: [
      { plan: 'Free', sgd: '$0',  cny: '¥0',   features_en: '5 Pro searches/day, basic search',        features_zh: '每日5次Pro搜索，基础搜索' },
      { plan: 'Pro',  sgd: '$27', cny: '¥145', features_en: 'Unlimited Pro searches, file upload, API', features_zh: '无限Pro搜索，文件上传，API访问' },
    ],
    pros_en: [
      'Citation links actually point to the specific page section, not just the homepage',
      'Real-time indexing — tested with breaking news 20 minutes old, results were accurate',
      'Follow-up questions maintain context better than any other search AI',
      'Pro searches use full frontier models (GPT-4o, Claude) not distilled versions',
    ],
    pros_zh: [
      '引用链接真正指向特定页面段落，而非首页',
      '实时索引——测试了20分钟前的突发新闻，结果准确',
      '追问上下文保持能力优于其他任何搜索AI',
      'Pro搜索使用完整前沿模型（GPT-4o、Claude），非精简版',
    ],
    cons_en: [
      'Chinese-language search quality drops significantly — pulls less authoritative CN sources',
      'Not designed for creative or generative tasks; feels wrong to use it that way',
      'Hallucination risk rises noticeably on niche technical topics',
    ],
    cons_zh: [
      '中文搜索质量明显下降——拉取的中文权威来源较少',
      '不适合创意或生成类任务，强行使用体验很差',
      '在小众技术话题上，幻觉风险明显上升',
    ],
    overview_en: `<h2>What we actually tested</h2><p>For six weeks, every time we needed to research something for our own work — competitor pricing, recent product launches, regulatory changes — we ran the query through both Perplexity Pro and ChatGPT Plus. We kept a log. The result wasn't even close.</p><p>Perplexity was right more often, faster, and cited better sources.</p><h2>Why citations matter more than you think</h2><p>Most AI tools cite sources the way undergraduates cite Wikipedia — the link is there to look credible, not because you're actually expected to click it. Perplexity is different. The in-line citations point to the specific paragraph in the source document that supports the claim.</p><blockquote>We spot-checked 50 citations across 10 queries. 46 of 50 took us directly to the supporting text. Compare this to ChatGPT Plus with Bing, where our spot-check found the source document in about 70% of cases.</blockquote><h2>Where it breaks down</h2><p>Chinese-language research is a real limitation. Perplexity's index skews heavily towards English-language sources. For the Asia-Pacific professional who works in both languages, this is the gap that matters.</p>`,
    overview_zh: `<h2>我们实际测试了什么</h2><p>六周内，每当我们需要为自己的工作研究某些内容，我们都同时在 Perplexity Pro 和 ChatGPT Plus 上运行查询。结果毫无悬念——Perplexity 更常正确、更快速、来源引用更好。</p><h2>为什么引用比你想的更重要</h2><p>Perplexity 的行内引用指向来源文档中支持该主张的具体段落。我们在10次查询中抽查了50个引用。50个中有46个直接带我们到支持文本。</p><blockquote>对比带必应搜索的 ChatGPT Plus，我们的抽查发现约70%的情况能找到来源文档。</blockquote><h2>崩溃点在哪里</h2><p>中文研究是真实的局限。Perplexity 的索引严重偏向英文来源。对于同时使用两种语言工作的亚太职场人，这是最关键的差距。</p>`,
    verdict_en: `Perplexity Pro is the best research tool we've tested, and $20/month is easy to justify if you spend more than two hours a week doing online research. <strong>The caveats: don't use it as a primary tool if your work is primarily in Chinese, and don't use it for content generation.</strong>`,
    verdict_zh: `Perplexity Pro 是我们测试过的最佳研究工具，如果你每周花超过两小时做专业在线研究，$20/月很容易值回。<strong>注意事项：如果你的工作主要用中文，不要把它作为主力工具；也不要用它来生成内容。</strong>`,
    who_buy_en: ['Analysts and researchers by trade', 'Journalists and fact-checkers', 'Consultants writing client briefings', 'Anyone replacing deep Google dives'],
    who_buy_zh: ['分析师和研究人员', '记者和事实核查人员', '撰写客户简报的顾问', '任何需要替代深度谷歌搜索的人'],
    who_skip_en: ['Teams working primarily in Chinese', 'Users who want AI to write content, not just find it', 'Casual users who search a few times a week'],
    who_skip_zh: ['主要用中文工作的团队', '想让AI写内容而非只是查找的用户', '每周只搜索几次的轻度用户'],
  },

  cursor: {
    tagline_en: 'Anysphere · AI Code Editor',
    tagline_zh: 'Anysphere · AI 代码编辑器',
    launched: 'Mar 2024 · v0.40: Jan 2026',
    pricing_en: 'Free / $20 mo / $40 mo',
    pricing_zh: '免费 / $20/月 / $40/月',
    website: 'cursor.com',
    score_breakdown: [
      { label_en: 'Code Completion',    label_zh: '代码补全',     val: 95, g: true },
      { label_en: 'Codebase Context',   label_zh: '代码库上下文', val: 93, g: true },
      { label_en: 'Refactor Quality',   label_zh: '重构质量',     val: 88, g: true },
      { label_en: 'Speed',              label_zh: '响应速度',     val: 85 },
      { label_en: 'Value for Money',    label_zh: '性价比',       val: 85, g: true },
    ],
    pricing_table: [
      { plan: 'Free',     sgd: '$0',  cny: '¥0',   features_en: '2000 completions/mo, limited chat',         features_zh: '每月2000次补全，有限聊天' },
      { plan: 'Pro',      sgd: '$27', cny: '¥145', features_en: 'Unlimited completions, full chat, all models', features_zh: '无限补全，完整聊天，所有模型' },
      { plan: 'Business', sgd: '$54', cny: '¥290', features_en: 'Per seat, SSO, admin, privacy mode',        features_zh: '按席位，SSO，管理，隐私模式' },
    ],
    pros_en: [
      'Full codebase indexing means it understands your architecture, not just the open file',
      'Tab autocomplete is genuinely predictive — often suggests 3-4 lines ahead correctly',
      'Composer mode handles multi-file refactors that would take 20+ minutes manually',
      'Model flexibility: switch between Claude 4, GPT-4o, and others mid-session',
    ],
    pros_zh: [
      '全代码库索引意味着它理解你的架构，而非仅仅当前打开的文件',
      'Tab自动补全真正具有预测性——通常能正确预测3-4行后续代码',
      'Composer模式处理多文件重构，手动操作需要20分钟以上',
      '模型灵活性：会话中途可在 Claude 4、GPT-4o 等之间切换',
    ],
    cons_en: [
      'Privacy concerns: codebase is indexed and sent to Anysphere servers by default',
      'Business plan required for proper enterprise privacy controls',
      'Heavy RAM usage with large repos — 16GB+ recommended',
    ],
    cons_zh: [
      '隐私顾虑：代码库默认被索引并发送到 Anysphere 服务器',
      '需要Business计划才有适当的企业隐私控制',
      '大型代码库使用内存较多——建议16GB以上',
    ],
    overview_en: `<h2>Testing methodology</h2><p>We ran Cursor against GitHub Copilot on three real Java projects: a Spring Boot microservice (~12K lines), a legacy monolith migration (~60K lines), and a greenfield REST API. Two senior developers alternated tools daily for three weeks.</p><p>The results were clear enough that both developers switched to Cursor as their default before the test period ended.</p><h2>The codebase context advantage</h2><p>The fundamental difference between Cursor and every other code AI is that Cursor knows your whole codebase. When you ask it to "add error handling consistent with how we handle it elsewhere," it actually goes and finds how you handle it elsewhere.</p><blockquote>On the 60K-line legacy migration, we asked Cursor to identify all the places where a deprecated API method was called and write replacement code. It found 23 call sites, got 21 of 23 exactly right on the first pass. This task would have taken a developer a full day manually.</blockquote><h2>Composer mode for real refactors</h2><p>We used Composer to add a new authentication middleware that needed touching seven files across three packages. The first pass was 85% correct — one file missed a null check, one had the wrong import path. A second prompt fixed both.</p>`,
    overview_zh: `<h2>测试方法</h2><p>我们在三个真实的 Java 项目上对 Cursor 和 GitHub Copilot 进行了对比。两名高级开发者在三周内每天交替使用工具。结果足够清晰，两位开发者都在测试期结束前将Cursor设为默认工具。</p><h2>代码库上下文优势</h2><p>Cursor与其他所有代码AI的根本区别在于：Cursor了解你的整个代码库。当你让它"添加与我们其他地方一致的错误处理"时，它真的会去找你其他地方是怎么处理的。</p><blockquote>在6万行遗留迁移项目中，我们让Cursor识别所有调用废弃API方法的位置。它找到了23个调用点，第一次就正确完成了21个替换。这项任务手动操作需要开发者一整天。</blockquote><h2>真实重构的Composer模式</h2><p>我们用它添加了一个需要触及三个包中七个文件的新认证中间件。第一次结果85%正确，第二次提示修复了剩余问题。</p>`,
    verdict_en: `Cursor is the most impactful developer tool to emerge since GitHub Copilot itself. <strong>If you're a Java developer working on medium-to-large projects and you haven't tried Cursor yet, you're leaving significant productivity on the table.</strong>`,
    verdict_zh: `Cursor 是自 GitHub Copilot 本身以来出现的最具影响力的开发工具。<strong>如果您是一名在中大型项目上工作的Java开发者，还没有尝试过Cursor，那您正在把大量生产力留在桌上。</strong>`,
    who_buy_en: ['Backend developers on real codebases (1K+ lines)', 'Teams doing legacy code migration', 'Senior devs who spend time on repetitive boilerplate'],
    who_buy_zh: ['在真实代码库（1K行以上）工作的后端开发者', '进行遗留代码迁移的团队', '花时间处理重复样板代码的高级开发者'],
    who_skip_en: ['Teams with strict code confidentiality requirements on Free/Pro plans', 'Developers who only write short scripts'],
    who_skip_zh: ['在免费/Pro计划上有严格代码保密要求的团队', '只编写短脚本的开发者'],
  },
}
