import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const design_type = formData.get('design_type');
        const size_requirements = formData.get('size_requirements');
        const budget_min = formData.get('budget_min') || null;
        const budget_max = formData.get('budget_max') || null;
        const deadline = formData.get('deadline') || null;
        const special_instructions = formData.get('special_instructions');

        let reference_image = null;
        let reference_image_mime = null;
        const imageFile = formData.get('reference_image');
        if (imageFile && imageFile.size > 0) {
            const buffer = Buffer.from(await imageFile.arrayBuffer());
            reference_image = buffer;
            reference_image_mime = imageFile.type;
        }

        const result = await query(
            `INSERT INTO custom_orders (name, email, phone, design_type, reference_image, reference_image_mime,
       size_requirements, budget_min, budget_max, deadline, special_instructions)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id, name, email, created_at`,
            [name, email, phone, design_type, reference_image, reference_image_mime,
                size_requirements, budget_min, budget_max, deadline, special_instructions]
        );

        return NextResponse.json({ success: true, order: result.rows[0] }, { status: 201 });
    } catch (error) {
        console.error('Custom order error:', error);
        return NextResponse.json({ error: 'Failed to submit order' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const result = await query(
            'SELECT id, name, email, phone, design_type, size_requirements, budget_min, budget_max, deadline, special_instructions, status, created_at FROM custom_orders ORDER BY created_at DESC'
        );
        return NextResponse.json({ orders: result.rows });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
}
