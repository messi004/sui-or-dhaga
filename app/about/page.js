import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'About Us - Sui or Dhaga',
    description: 'Learn about Sui or Dhaga\'s journey, our founder\'s passion for embroidery, and our commitment to preserving traditional Indian embroidery techniques.',
};

export default function AboutPage() {
    const values = [
        { icon: '🤲', title: 'Handcrafted with Love', desc: 'Every piece is made entirely by hand, with no shortcuts. We believe in the irreplaceable value of human touch.' },
        { icon: '🌿', title: 'Sustainable Materials', desc: 'We source premium, eco-friendly threads and fabrics, supporting sustainable practices in the textile industry.' },
        { icon: '🏘️', title: 'Supporting Local Artisans', desc: 'We collaborate with skilled artisans from across India, ensuring fair wages and preserving traditional livelihoods.' },
        { icon: '✨', title: 'Uncompromising Quality', desc: 'Each piece undergoes rigorous quality checks before reaching you. We stand behind every stitch we make.' },
    ];

    const process = [
        { step: '01', icon: '✏️', title: 'Design', desc: 'We begin with a detailed consultation to understand your vision. Our artist sketches multiple design options for your approval.' },
        { step: '02', icon: '📐', title: 'Sketch & Transfer', desc: 'The approved design is carefully transferred onto premium fabric using traditional marking techniques.' },
        { step: '03', icon: '🪡', title: 'Stitch', desc: 'The heart of our work — hours of meticulous hand-embroidery using the finest threads, bringing the design to life stitch by stitch.' },
        { step: '04', icon: '✨', title: 'Finish & Deliver', desc: 'Final quality inspection, gentle washing if needed, and careful packaging to ensure your piece arrives in perfect condition.' },
    ];

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.label}>Our Story</span>
                    <h1>Where Passion Meets<br /><em>Craftsmanship</em></h1>
                    <p>A journey of needles, threads, and the timeless art of embroidery</p>
                </div>
            </section>

            {/* Journey */}
            <section className="section">
                <div className="container">
                    <div className={styles.journeyGrid}>
                        <div className={styles.journeyText}>
                            <span className="section-label">Our Journey</span>
                            <h2>From Passion to Purpose</h2>
                            <div className="divider" style={{ margin: '16px 0' }}></div>
                            <p>
                                Sui or Dhaga began as a personal obsession — a deep, almost meditative love for
                                the art of embroidery. Our founder spent years learning under master artisans
                                across India, absorbing the secrets of Kashmiri Aari work, the delicate shadow
                                play of Chikankari, the vibrant geometry of Phulkari, and the storytelling
                                tradition of Kantha.
                            </p>
                            <p style={{ marginTop: '16px' }}>
                                What started as a personal practice soon became a calling. Friends and family
                                began requesting pieces, and word spread about the extraordinary quality and
                                attention to detail. In 2022, Sui or Dhaga was born — not just as a business,
                                but as a mission to keep these ancient arts alive in the modern world.
                            </p>
                            <p style={{ marginTop: '16px' }}>
                                The name "Sui or Dhaga" — Needle and Thread — is a tribute to the fundamental
                                tools of our craft. Simple, humble, yet capable of creating extraordinary beauty.
                                Just as a needle and thread transform plain fabric into art, we believe in
                                transforming everyday moments into something extraordinary.
                            </p>
                        </div>
                        <div className={styles.journeyVisual}>
                            <div className={styles.founderCard}>
                                <div className={styles.founderAvatar}>
                                    <span>🧵</span>
                                </div>
                                <div className={styles.founderInfo}>
                                    <h3>The Founder</h3>
                                    <p className={styles.founderTitle}>Master Embroidery Artist</p>
                                    <p className={styles.founderBio}>
                                        Trained across multiple embroidery traditions, with over 8 years of experience
                                        in traditional Indian needlework. Passionate about preserving and sharing
                                        India's rich textile heritage.
                                    </p>
                                    <div className={styles.founderStats}>
                                        <div>
                                            <strong>8+</strong>
                                            <span>Years Experience</span>
                                        </div>
                                        <div>
                                            <strong>4</strong>
                                            <span>Traditions Mastered</span>
                                        </div>
                                        <div>
                                            <strong>500+</strong>
                                            <span>Pieces Created</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.quoteBox}>
                                <span className={styles.quoteIcon}>"</span>
                                <p>Every stitch is a meditation. Every piece is a prayer. I don't just make embroidery — I tell stories through thread.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section" style={{ background: 'var(--gray-100)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">How We Create</span>
                        <h2 className="section-title">Our Creative Process</h2>
                        <div className="divider"></div>
                        <p className="section-subtitle">From your idea to a finished masterpiece — every step done with care</p>
                    </div>
                    <div className={styles.processGrid}>
                        {process.map((p, i) => (
                            <div key={p.step} className={styles.processCard}>
                                <div className={styles.processHeader}>
                                    <span className={styles.processNum}>{p.step}</span>
                                    <span className={styles.processIcon}>{p.icon}</span>
                                </div>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                                {i < process.length - 1 && (
                                    <div className={styles.processConnector}></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">What We Stand For</span>
                        <h2 className="section-title">Our Values</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map(v => (
                            <div key={v.title} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <h2>Ready to Own a Piece of Art?</h2>
                    <p>Explore our collection or place a custom order today.</p>
                    <div className={styles.ctaBtns}>
                        <Link href="/collections" className="btn btn-gold">View Collections</Link>
                        <Link href="/custom-orders" className="btn btn-outline">Custom Order</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
