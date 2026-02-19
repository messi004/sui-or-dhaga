import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const featured = searchParams.get('featured');
        const category = searchParams.get('category');
        const limit = searchParams.get('limit') || 50;

        let sql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             pi.id as primary_image_id
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
    `;
        const params = [];
        const conditions = [];

        if (featured === 'true') {
            conditions.push(`p.is_featured = true`);
        }
        if (category) {
            params.push(category);
            conditions.push(`c.slug = $${params.length}`);
        }

        if (conditions.length > 0) {
            sql += ' WHERE ' + conditions.join(' AND ');
        }

        sql += ` ORDER BY p.created_at DESC LIMIT $${params.length + 1}`;
        params.push(limit);

        const result = await query(sql, params);
        return NextResponse.json({ products: result.rows });
    } catch (error) {
        console.error('Products GET error:', error);
        return NextResponse.json({ error: 'Failed to fetch products', details: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { name, slug, description, price, category_id, sizes, material, care_instructions, delivery_days, is_featured, stock } = body;

        const result = await query(
            `INSERT INTO products (name, slug, description, price, category_id, sizes, material, care_instructions, delivery_days, is_featured, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
            [name, slug, description, price, category_id, JSON.stringify(sizes || []), material, care_instructions, delivery_days || 7, is_featured || false, stock || 0]
        );

        return NextResponse.json({ product: result.rows[0] }, { status: 201 });
    } catch (error) {
        console.error('Products POST error:', error);
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
