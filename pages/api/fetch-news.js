/**
 * Vercel Cron handler — fetches AI-related stories from Hacker News.
 * Scheduled via vercel.json: runs daily at 06:00 UTC.
 *
 * To persist results, connect a store (Vercel KV, Supabase, etc.) and
 * replace the TODO block below.
 *
 * Secure with CRON_SECRET env var: set it in Vercel dashboard → Settings → Environment Variables.
 */

export default async function handler(req, res) {
  // Only allow GET (Vercel Cron uses GET)
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Verify the request comes from Vercel Cron
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // 1. Fetch top 100 story IDs from Hacker News
    const topRes = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
    const topIds = await topRes.json();

    // 2. Fetch details for the first 50 stories in parallel
    const stories = await Promise.all(
      topIds.slice(0, 50).map((id) =>
        fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then((r) => r.json())
      )
    );

    // 3. Filter for AI-related stories
    const AI_KEYWORDS = [
      'ai', 'llm', 'gpt', 'claude', 'gemini', 'openai', 'anthropic',
      'chatgpt', 'copilot', 'midjourney', 'stable diffusion', 'machine learning',
      'artificial intelligence', 'neural', 'transformer',
    ];

    const aiStories = stories
      .filter((s) => {
        if (!s || !s.title) return false;
        const title = s.title.toLowerCase();
        return AI_KEYWORDS.some((kw) => title.includes(kw));
      })
      .slice(0, 10)
      .map((s) => ({
        id: s.id,
        title: s.title,
        url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
        score: s.score,
        by: s.by,
        time: s.time,
      }));

    // TODO: persist aiStories to your store, e.g.:
    // await kv.set('ai-news', JSON.stringify(aiStories), { ex: 86400 });

    return res.status(200).json({
      success: true,
      fetched: aiStories.length,
      stories: aiStories,
    });
  } catch (err) {
    console.error('[fetch-news]', err);
    return res.status(500).json({ error: 'Failed to fetch news' });
  }
}
