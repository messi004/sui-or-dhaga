import { query } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
    const { category } = await params;

    // Handle 'all' case
    if (category === 'all') {
        return {
            title: 'All Products - Sui or Dhaga',
            description: 'Browse our complete collection of handcrafted embroidery.'
        };
    }

    const { rows } = await query('SELECT name, description FROM categories WHERE slug = $1', [category]);

    if (rows.length === 0) {
        return {
            title: 'Category Not Found',
        };
    }

    return {
        title: `${rows[0].name} - Sui or Dhaga`,
        description: rows[0].description,
    };
}

async function getCategory(slug) {
    if (slug === 'all') {
        return {
            name: 'All Collections',
            description: 'A curated selection of our finest embroidery work across all styles.',
            slug: 'all'
        };
    }

    const { rows } = await query('SELECT * FROM categories WHERE slug = $1', [slug]);
    return rows[0];
}

async function getProducts(categorySlug) {
    let text = `
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               pi.id as primary_image_id
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
    `;

    const params = [];

    if (categorySlug !== 'all') {
        text += ` WHERE c.slug = $1`;
        params.push(categorySlug);
    }

    text += ` ORDER BY p.created_at DESC`;

    const { rows } = await query(text, params);
    return rows;
}

export default async function CategoryPage({ params }) {
    const { category } = await params;
    const [catData, products] = await Promise.all([
        getCategory(category),
        getProducts(category)
    ]);

    if (!catData) {
        notFound();
    }

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className="container">
                    <Link href="/collections" className={styles.backLink}>← Back to Collections</Link>
                    <h1>{catData.name}</h1>
                    <p>{catData.description}</p>
                </div>
            </header>

            <div className="container section">
                {products.length > 0 ? (
                    <div className={styles.productsGrid}>
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className={styles.empty}>
                        <span className={styles.emptyIcon}>🧵</span>
                        <h3>No products found in this collection yet.</h3>
                        <p>We are constantly adding new pieces. Check back soon!</p>
                        <Link href="/custom-orders" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-flex' }}>
                            Request Custom Order
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
