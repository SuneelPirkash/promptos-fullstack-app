import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET /api/items - Retrieve records from Supabase
export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // In-memory fallback if Supabase credentials are not yet configured
      return NextResponse.json({
        data: [
          { id: '1', title: 'Sample item #1', status: 'active', created_at: new Date().toISOString() },
          { id: '2', title: 'Sample item #2', status: 'pending', created_at: new Date().toISOString() },
        ],
        source: 'mock_fallback',
      });
    }

    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data, source: 'supabase' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}

// POST /api/items - Create a new record in Supabase
export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 422 });
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return NextResponse.json({
        data: { id: Math.random().toString(36).slice(2), ...body, created_at: new Date().toISOString() },
        source: 'mock_fallback',
      });
    }

    const { data, error } = await supabase
      .from('items')
      .insert([body])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data, source: 'supabase' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}
