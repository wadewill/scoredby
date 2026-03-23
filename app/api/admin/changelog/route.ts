import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl     = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseService = process.env.SUPABASE_SECRET_KEY
const adminToken      = process.env.ADMIN_TOKEN

export async function POST(req: NextRequest) {
  // Auth check
  const auth = req.headers.get('authorization')
  if (!adminToken || auth !== `Bearer ${adminToken}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!supabaseUrl || !supabaseService) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { review_id, type, title_en, title_zh, body_en, body_zh, score_before, score_after, significance } = body

  if (!review_id || !type || !title_en || !title_zh) {
    return NextResponse.json({ error: 'Missing required fields: review_id, type, title_en, title_zh' }, { status: 400 })
  }

  const headers: HeadersInit = {
    apikey: supabaseService,
    Authorization: `Bearer ${supabaseService}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  }

  // Insert changelog entry
  const insertRes = await fetch(`${supabaseUrl}/rest/v1/changelog`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ review_id, type, title_en, title_zh, body_en, body_zh, score_before, score_after, significance }),
  })

  if (!insertRes.ok) {
    const err = await insertRes.text()
    return NextResponse.json({ error: err }, { status: 500 })
  }

  const [entry] = await insertRes.json()

  // If score_update, update review score
  if (type === 'score_update' && score_after != null) {
    await fetch(`${supabaseUrl}/rest/v1/reviews?id=eq.${review_id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ score: score_after, updated_at: new Date().toISOString() }),
    })
  }

  return NextResponse.json({ success: true, entry })
}
