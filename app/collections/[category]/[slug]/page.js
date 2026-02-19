import { query } from '@/lib/db';
import { notFound } from 'next/navigation';
import ProductPageClient from './page.client';

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const { rows } = await query('SELECT name, description FROM products WHERE slug = $1', [slug]);

    if (rows.length === 0) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: `${rows[0].name} - Sui or Dhaga`,
        description: rows[0].description,
    };
}

async function getProduct(slug) {
    const text = `
        SELECT p.*, c.name as category_name, c.slug as category_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.slug = $1
    `;
    const { rows } = await query(text, [slug]);
    return rows[0];
}

async function getProductImages(productId) {
    const { rows } = await query(
        'SELECT id FROM product_images WHERE product_id = $1 ORDER BY is_primary DESC, sort_order ASC',
        [productId]
    );
    return rows;
}

async function getRelatedProducts(categoryId, currentProductId) {
    const text = `
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               pi.id as primary_image_id
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
        WHERE p.category_id = $1 AND p.id != $2
        ORDER BY RANDOM()
        LIMIT 4
    `;
    const { rows } = await query(text, [categoryId, currentProductId]);
    return rows;
}

export default async function ProductPage({ params }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    const [images, relatedProducts] = await Promise.all([
        getProductImages(product.id),
        getRelatedProducts(product.category_id, product.id)
    ]);

    return <ProductPageClient product={product} images={images} relatedProducts={relatedProducts} />;
}
