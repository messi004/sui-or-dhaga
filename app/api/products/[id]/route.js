import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const isNumeric = /^\d+$/.test(id);
        const sql = isNumeric
            ? `SELECT p.*, c.name as category_name, c.slug as category_slug
               FROM products p LEFT JOIN categories c ON p.category_id = c.id
               WHERE p.id = $1`
            : `SELECT p.*, c.name as category_name, c.slug as category_slug
               FROM products p LEFT JOIN categories c ON p.category_id = c.id
               WHERE p.slug = $1`;
        const result = await query(sql, [isNumeric ? parseInt(id) : id]);
        if (result.rows.length === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }
        const product = result.rows[0];
        // Get all images
        const images = await query(
            'SELECT id, is_primary, sort_order FROM product_images WHERE product_id = $1 ORDER BY sort_order',
            [product.id]
        );
        product.images = images.rows;
        return NextResponse.json({ product });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, slug, description, price, category_id, sizes, material, care_instructions, delivery_days, is_featured, stock } = body;
        const result = await query(
            `UPDATE products SET name=$1, slug=$2, description=$3, price=$4, category_id=$5, sizes=$6,
       material=$7, care_instructions=$8, delivery_days=$9, is_featured=$10, stock=$11
       WHERE id=$12 RETURNING *`,
            [name, slug, description, price, category_id, JSON.stringify(sizes || []), material, care_instructions, delivery_days, is_featured, stock, id]
        );
        return NextResponse.json({ product: result.rows[0] });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        await query('DELETE FROM products WHERE id = $1', [id]);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
