import Link from 'next/link';
import { query } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

async function getFeaturedProducts() {
    try {
        const result = await query(
            `SELECT p.*, c.name as category_name, c.slug as category_slug,
              pi.id as primary_image_id
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
       WHERE p.is_featured = true
       ORDER BY p.created_at DESC LIMIT 6`
        );
        return result.rows;
    } catch { return []; }
}

async function getTestimonials() {
    try {
        const result = await query(
            'SELECT * FROM testimonials WHERE is_active = true ORDER BY created_at DESC LIMIT 6'
        );
        return result.rows;
    } catch { return []; }
}

async function getSettings() {
    try {
        const result = await query('SELECT key, value FROM site_settings');
        const settings = {};
        result.rows.forEach(row => { settings[row.key] = row.value; });
        return settings;
    } catch { return {}; }
}

export default async function HomePage() {
    const [products, testimonials, settings] = await Promise.all([getFeaturedProducts(), getTestimonials(), getSettings()]);
    const instagramUrl = settings.instagram_url || 'https://www.instagram.com/suii_or_dhagaa';

    const techniques = [
        { name: 'Kashmiri', icon: '🌸', desc: 'Intricate floral motifs from the valley' },
        { name: 'Chikankari', icon: '🪡', desc: 'Delicate shadow work from Lucknow' },
        { name: 'Phulkari', icon: '🌼', desc: 'Vibrant flower work from Punjab' },
        { name: 'Kantha', icon: '✨', desc: 'Running stitch art from Bengal' },
    ];

    const defaultTestimonials = [
        { id: 1, customer_name: 'Priya Sharma', review_text: 'Absolutely stunning work! The Kashmiri embroidery on my dupatta is breathtaking. Every stitch is perfect.', rating: 5 },
        { id: 2, customer_name: 'Anjali Mehta', review_text: 'Ordered a custom piece for my wedding trousseau. The attention to detail is incredible. Highly recommend!', rating: 5 },
        { id: 3, customer_name: 'Deepika Nair', review_text: 'The Chikankari kurta I ordered is so elegant. The quality of thread and fabric is top-notch.', rating: 5 },
    ];

    const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContent}>
                    <span className={styles.heroLabel}>✦ Handcrafted with Love ✦</span>
                    <h1 className={styles.heroTitle}>
                        Every Thread Tells a Story,<br />
                        <em>Every Stitch is an Art</em>
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Premium handcrafted embroidery — where tradition meets artistry
                    </p>
                    <div className={styles.heroBtns}>
                        <Link href="/collections" className="btn btn-gold">
                            View Our Collection
                        </Link>
                        <Link href="/custom-orders" className="btn btn-outline">
                            Custom Order
                        </Link>
                    </div>
                </div>
                <div className={styles.heroScroll}>
                    <span>Scroll to explore</span>
                    <div className={styles.scrollLine}></div>
                </div>
            </section>

            {/* Brand Story */}
            <section className={`${styles.intro} section`}>
                <div className="container">
                    <div className={styles.introGrid}>
                        <div className={styles.introText}>
                            <span className="section-label">Our Story</span>
                            <h2>Where Needle Meets Soul</h2>
                            <div className="divider" style={{ margin: '16px 0' }}></div>
                            <p>
                                Sui or Dhaga was born from a deep love for India's rich embroidery heritage.
                                Founded by a passionate artisan trained in the traditional techniques of Kashmiri,
                                Chikankari, Phulkari, and Kantha embroidery, we bring centuries-old craftsmanship
                                into the modern world.
                            </p>
                            <p style={{ marginTop: '16px' }}>
                                Every piece we create is a labor of love — hours of meticulous hand-stitching,
                                premium threads, and a deep respect for the artisans who came before us.
                                We believe that true luxury lies in the handmade, in the imperfect perfection
                                of a human touch.
                            </p>
                            <p style={{ marginTop: '16px' }}>
                                Our name, "Sui or Dhaga" (Needle and Thread), captures the essence of our craft —
                                two simple tools that, in the right hands, create extraordinary beauty.
                            </p>
                            <Link href="/about" className="btn btn-outline-maroon" style={{ marginTop: '28px' }}>
                                Our Full Story →
                            </Link>
                        </div>
                        <div className={styles.introVisual}>
                            <div className={styles.techniqueGrid}>
                                {techniques.map(t => (
                                    <div key={t.name} className={styles.techniqueCard}>
                                        <span className={styles.techniqueIcon}>{t.icon}</span>
                                        <h4>{t.name}</h4>
                                        <p>{t.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <div className={styles.statsBar}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        {[
                            { num: '500+', label: 'Pieces Crafted' },
                            { num: '200+', label: 'Happy Customers' },
                            { num: '4', label: 'Embroidery Styles' },
                            { num: '100%', label: 'Handmade' },
                        ].map(s => (
                            <div key={s.label} className={styles.stat}>
                                <span className={styles.statNum}>{s.num}</span>
                                <span className={styles.statLabel}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Products */}
            <section className="section" style={{ background: 'var(--gray-100)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Best Sellers</span>
                        <h2 className="section-title">Featured Collection</h2>
                        <div className="divider"></div>
                        <p className="section-subtitle">
                            Handpicked pieces that showcase the finest of our embroidery artistry
                        </p>
                    </div>

                    {products.length > 0 ? (
                        <div className={styles.productsGrid}>
                            {products.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    ) : (
                        <div className={styles.emptyProducts}>
                            <div className={styles.emptyIcon}>🧵</div>
                            <h3>Collection Coming Soon</h3>
                            <p>We're adding our finest pieces. Check back soon or place a custom order!</p>
                            <Link href="/custom-orders" className="btn btn-primary" style={{ marginTop: '20px' }}>
                                Place Custom Order
                            </Link>
                        </div>
                    )}

                    <div style={{ textAlign: 'center', marginTop: '48px' }}>
                        <Link href="/collections" className="btn btn-primary">
                            View Full Collection
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">How We Work</span>
                        <h2 className="section-title">The Art of Creation</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.processGrid}>
                        {[
                            { step: '01', title: 'Design', icon: '✏️', desc: 'We sketch your vision, choosing motifs and patterns that tell your story.' },
                            { step: '02', title: 'Sketch', icon: '📐', desc: 'The design is transferred onto fabric with precision and care.' },
                            { step: '03', title: 'Stitch', icon: '🪡', desc: 'Hours of meticulous hand-embroidery bring the design to life.' },
                            { step: '04', title: 'Finish', icon: '✨', desc: 'Final touches, quality check, and careful packaging for delivery.' },
                        ].map((p, i) => (
                            <div key={p.step} className={styles.processStep}>
                                <div className={styles.processNum}>{p.step}</div>
                                <div className={styles.processIcon}>{p.icon}</div>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                                {i < 3 && <div className={styles.processArrow}>→</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ background: '#1a0a0a' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-label" style={{ color: '#C9A84C' }}>Customer Love</span>
                        <h2 className="section-title" style={{ color: 'white' }}>What Our Customers Say</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.testimonialsGrid}>
                        {displayTestimonials.map(t => (
                            <div key={t.id} className={styles.testimonialCard}>
                                <div className={styles.stars}>
                                    {'★'.repeat(t.rating || 5)}
                                </div>
                                <p className={styles.reviewText}>"{t.review_text}"</p>
                                <div className={styles.reviewer}>
                                    <div className={styles.reviewerAvatar}>
                                        {t.customer_name?.charAt(0)}
                                    </div>
                                    <span className={styles.reviewerName}>{t.customer_name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <span className="section-label">Custom Orders</span>
                        <h2>Have a Design in Mind?</h2>
                        <p>We craft personalized embroidery pieces for weddings, gifts, home décor, and more.</p>
                        <div className={styles.ctaBtns}>
                            <Link href="/custom-orders" className="btn btn-primary">
                                Start Your Custom Order
                            </Link>
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline-maroon"
                            >
                                📸 See More on Instagram
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
