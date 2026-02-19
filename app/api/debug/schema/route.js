import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const tableSchema = await query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'product_images'
        `);

        const sampleData = await query('SELECT id, product_id, is_primary, octet_length(image_data) as size FROM product_images');

        return NextResponse.json({
            schema: tableSchema.rows,
            data: sampleData.rows
        });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
