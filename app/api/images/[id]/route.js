import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/images/[id] - Serve binary image from DB
export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const result = await query(
            'SELECT image_data, image_mime FROM product_images WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            console.log(`Image not found for id: ${id}`);
            return new NextResponse('Image not found', { status: 404 });
        }

        const { image_data, image_mime } = result.rows[0];

        return new NextResponse(image_data, {
            headers: {
                'Content-Type': image_mime || 'image/jpeg',
                'Cache-Control': 'public, max-age=31536000',
            },
        });
    } catch (error) {
        console.error('Image fetch error:', error);
        return new NextResponse('Error', { status: 500 });
    }
}
