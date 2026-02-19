import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const result = await query(
            `SELECT t.*, p.name as product_name FROM testimonials t
       LEFT JOIN products p ON t.product_id = p.id
       WHERE t.is_active = true ORDER BY t.created_at DESC`
        );
        return NextResponse.json({ testimonials: result.rows });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { customer_name, review_text, rating, product_id } = body;
        const result = await query(
            'INSERT INTO testimonials (customer_name, review_text, rating, product_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [customer_name, review_text, rating || 5, product_id || null]
        );
        return NextResponse.json({ testimonial: result.rows[0] }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create testimonial' }, { status: 500 });
    }
}
