import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: 'Not configured' }, { status: 503 })
  }

  const url = `${supabaseUrl}/rest/v1/changelog?id=eq.${params.id}&select=*,review:reviews(id,icon,title_en,category)&limit=1`
  const headers: HeadersInit = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
  }

  try {
    const res = await fetch(url, { headers, next: { revalidate: 60 } })
    const data = await res.json()
    const entry = Array.isArray(data) ? data[0] : null
    if (!entry) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(entry)
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
