import Link from 'next/link';
import { query } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

export const metadata = {
    title: 'Collections - Sui or Dhaga',
    description: 'Explore our handcrafted embroidery collections — Traditional, Contemporary, and Custom pieces.',
};

async function getCategories() {
    try {
        const result = await query('SELECT * FROM categories ORDER BY name');
        return result.rows;
    } catch { return []; }
}

async function getProducts() {
    try {
        const result = await query(
            `SELECT p.*, c.name as category_name, c.slug as category_slug,
              pi.id as primary_image_id
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
       ORDER BY p.created_at DESC`
        );
        return result.rows;
    } catch { return []; }
}

const categoryInfo = {
    'traditional-embroidery': {
        icon: '🌸',
        subCategories: ['Kashmiri', 'Chikankari', 'Phulkari', 'Kantha'],
        color: '#8B1A1A',
    },
    'contemporary-designs': {
        icon: '🎨',
        subCategories: ['Home Décor', 'Fashion', 'Wall Art', 'Accessories'],
        color: '#4A3728',
    },
    'custom-orders': {
        icon: '✨',
        subCategories: ['Personalized Gifts', 'Wedding', 'Corporate', 'Home'],
        color: '#C9A84C',
    },
};

export default async function CollectionsPage() {
    const [categories, products] = await Promise.all([getCategories(), getProducts()]);

    const defaultCategories = [
        { id: 1, name: 'Traditional Embroidery', slug: 'traditional-embroidery', description: 'Kashmiri, Chikankari, Phulkari, and Kantha embroidery pieces crafted with centuries-old techniques.' },
        { id: 2, name: 'Contemporary Designs', slug: 'contemporary-designs', description: 'Modern home décor, fashion accessories, and wall art with a contemporary twist.' },
        { id: 3, name: 'Custom Orders', slug: 'custom-orders', description: 'Personalized embroidery pieces crafted to your specifications.' },
    ];

    const displayCategories = categories.length > 0 ? categories : defaultCategories;

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.label}>Handcrafted Pieces</span>
                    <h1>Our Collections</h1>
                    <p>Discover the art of embroidery across traditions and styles</p>
                </div>
            </section>

            {/* Category Cards */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Browse By Style</span>
                        <h2 className="section-title">Choose Your Collection</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.categoriesGrid}>
                        {displayCategories.map(cat => {
                            const info = categoryInfo[cat.slug] || { icon: '🧵', subCategories: [], color: '#8B1A1A' };
                            return (
                                <Link key={cat.id} href={`/collections/${cat.slug}`} className={styles.categoryCard}>
                                    <div className={styles.categoryIcon} style={{ background: `${info.color}15`, color: info.color }}>
                                        {info.icon}
                                    </div>
                                    <h3>{cat.name}</h3>
                                    <p>{cat.description}</p>
                                    {info.subCategories.length > 0 && (
                                        <div className={styles.subCats}>
                                            {info.subCategories.map(s => (
                                                <span key={s} className={styles.subCat}>{s}</span>
                                            ))}
                                        </div>
                                    )}
                                    <span className={styles.exploreBtn}>Explore Collection →</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* All Products */}
            <section className="section" style={{ background: 'var(--gray-100)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">All Pieces</span>
                        <h2 className="section-title">Complete Collection</h2>
                        <div className="divider"></div>
                    </div>

                    {products.length > 0 ? (
                        <div className={styles.productsGrid}>
                            {products.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            <div className={styles.emptyIcon}>🧵</div>
                            <h3>Collection Coming Soon</h3>
                            <p>We're curating our finest pieces. Meanwhile, place a custom order!</p>
                            <Link href="/custom-orders" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-flex' }}>
                                Custom Order
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Custom Order CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <span className="section-label" style={{ color: '#C9A84C' }}>Can't find what you're looking for?</span>
                        <h2 style={{ color: 'white' }}>Create Your Own Piece</h2>
                        <p style={{ color: 'rgba(255,255,255,0.75)' }}>
                            We craft personalized embroidery to your exact specifications.
                        </p>
                        <Link href="/custom-orders" className="btn btn-gold" style={{ marginTop: '24px', display: 'inline-flex' }}>
                            Place Custom Order
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
