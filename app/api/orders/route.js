import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { product_id, customer_name, customer_email, customer_phone, shipping_address } = body;

        // Validation
        if (!product_id || !customer_name || !customer_email || !customer_phone || !shipping_address) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Insert order
        const text = `
            INSERT INTO product_orders 
            (product_id, customer_name, customer_email, customer_phone, shipping_address)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id
        `;
        const values = [product_id, customer_name, customer_email, customer_phone, shipping_address];

        const { rows } = await query(text, values);

        return NextResponse.json(
            { message: 'Order created successfully', orderId: rows[0].id },
            { status: 201 }
        );

    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const text = `
            SELECT po.*, p.name as product_name, p.price as product_price
            FROM product_orders po
            LEFT JOIN products p ON po.product_id = p.id
            ORDER BY po.created_at DESC
        `;
        const { rows } = await query(text);

        return NextResponse.json({ orders: rows });
    } catch (error) {
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
