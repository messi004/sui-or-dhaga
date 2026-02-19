import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

// POST /api/products/[id]/images - Upload image for a product
export async function POST(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const imageFile = formData.get('image');
        const is_primary = formData.get('is_primary') === 'true';

        if (!imageFile || imageFile.size === 0) {
            return NextResponse.json({ error: 'No image provided' }, { status: 400 });
        }

        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const mime = imageFile.type;

        // If setting as primary, unset others
        if (is_primary) {
            await query('UPDATE product_images SET is_primary = false WHERE product_id = $1', [id]);
        }

        const result = await query(
            'INSERT INTO product_images (product_id, image_data, image_mime, is_primary) VALUES ($1, $2, $3, $4) RETURNING id, is_primary',
            [id, buffer, mime, is_primary]
        );

        return NextResponse.json({ image: result.rows[0] }, { status: 201 });
    } catch (error) {
        console.error('Image upload error:', error);
        return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
    }
}

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const result = await query(
            'SELECT id, is_primary, sort_order FROM product_images WHERE product_id = $1 ORDER BY sort_order',
            [id]
        );
        return NextResponse.json({ images: result.rows });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 });
    }
}
