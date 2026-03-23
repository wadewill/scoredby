import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export async function GET(req: NextRequest) {
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ data: [], total: 0 })
  }

  const { searchParams } = req.nextUrl
  const type      = searchParams.get('type')
  const review_id = searchParams.get('review_id')
  const limit     = parseInt(searchParams.get('limit') ?? '20', 10)
  const offset    = parseInt(searchParams.get('offset') ?? '0', 10)

  let url = `${supabaseUrl}/rest/v1/changelog?select=*,review:reviews(id,icon,title_en,category)&order=published_at.desc`
  if (type)      url += `&type=eq.${type}`
  if (review_id) url += `&review_id=eq.${review_id}`
  url += `&limit=${limit}&offset=${offset}`

  const headers: HeadersInit = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
    Prefer: 'count=exact',
  }

  try {
    const res = await fetch(url, { headers, next: { revalidate: 60 } })
    const data = await res.json()
    const countHeader = res.headers.get('content-range')
    const total = countHeader ? parseInt(countHeader.split('/')[1] ?? '0', 10) : (Array.isArray(data) ? data.length : 0)
    return NextResponse.json({ data: Array.isArray(data) ? data : [], total })
  } catch {
    return NextResponse.json({ data: [], total: 0 }, { status: 500 })
  }
}
