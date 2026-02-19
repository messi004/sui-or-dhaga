'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

const faqs = [
    { q: 'How long does delivery take?', a: 'Standard pieces take 7-14 days. Custom orders take 3-6 weeks depending on complexity. We\'ll give you a specific timeline when you place your order.' },
    { q: 'Do you ship across India?', a: 'Yes! We ship pan-India via trusted courier partners. International shipping is available on request — please contact us for rates.' },
    { q: 'What is your return/exchange policy?', a: 'We accept returns within 7 days for standard pieces if the item is unused and in original condition. Custom orders are non-refundable as they are made specifically for you.' },
    { q: 'How do I care for my embroidered piece?', a: 'Dry clean or hand wash gently in cold water. Do not wring or tumble dry. Iron on reverse side with a cloth between iron and embroidery. Store flat or rolled, not folded.' },
    { q: 'Can I request a specific embroidery style?', a: 'Absolutely! We specialize in Kashmiri, Chikankari, Phulkari, and Kantha. We can also blend styles or create contemporary designs. Just describe your vision!' },
    { q: 'What is the minimum order for custom pieces?', a: 'There is no minimum order. We accept single custom pieces. Bulk orders (10+ pieces) receive a special discount — contact us for corporate pricing.' },
    { q: 'How do I track my order?', a: 'Once your order is dispatched, we\'ll send you a tracking number via WhatsApp and email. You can also contact us anytime for updates.' },
];

function FAQItem({ faq }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`}>
            <button className={styles.faqQuestion} onClick={() => setOpen(!open)}>
                <span>{faq.q}</span>
                <span className={styles.faqIcon}>{open ? '−' : '+'}</span>
            </button>
            {open && <div className={styles.faqAnswer}><p>{faq.a}</p></div>}
        </div>
    );
}

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [settings, setSettings] = useState({
        email: 'hello@suiordhaga.com',
        whatsapp: '919999999999',
        instagram_url: 'https://www.instagram.com/suii_or_dhagaa',
        instagram_handle: '@suii_or_dhagaa',
    });

    useEffect(() => {
        fetch('/api/settings')
            .then(r => r.json())
            .then(d => { if (d.settings) setSettings(prev => ({ ...prev, ...d.settings })); })
            .catch(() => { });
    }, []);

    const handleChange = e => {
        if (e.target.name === 'phone') {
            const val = e.target.value.replace(/\D/g, '').slice(0, 10);
            setForm(f => ({ ...f, phone: val }));
        } else {
            setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (form.phone && form.phone.length !== 10) {
            setError('Please enter a valid 10-digit phone number.');
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    phone: form.phone ? '+91' + form.phone : ''
                }),
            });
            const data = await res.json();
            if (data.success) {
                setSuccess(true);
                setForm({ name: '', email: '', phone: '', message: '' });
            } else {
                setError('Something went wrong. Please try again.');
            }
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.label}>Get In Touch</span>
                    <h1>We'd Love to<br /><em>Hear From You</em></h1>
                    <p>Questions, custom orders, or just want to say hello — we're here!</p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="container">
                    <div className={styles.contactGrid}>
                        {/* Info */}
                        <div className={styles.contactInfo}>
                            <span className="section-label">Contact Details</span>
                            <h2>Reach Out to Us</h2>
                            <div className="divider" style={{ margin: '16px 0' }}></div>
                            <p>We typically respond within 24 hours. For urgent inquiries, WhatsApp is the fastest way to reach us.</p>

                            <div className={styles.contactItems}>
                                <a href={`mailto:${settings.email}`} className={styles.contactItem}>
                                    <div className={styles.contactIcon}>📧</div>
                                    <div>
                                        <strong>Email</strong>
                                        <span>{settings.email}</span>
                                    </div>
                                </a>
                                <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                                    <div className={styles.contactIcon}>💬</div>
                                    <div>
                                        <strong>WhatsApp</strong>
                                        <span>Message us for quick replies</span>
                                    </div>
                                </a>
                                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                                    <div className={styles.contactIcon}>📸</div>
                                    <div>
                                        <strong>Instagram</strong>
                                        <span>{settings.instagram_handle}</span>
                                    </div>
                                </a>
                                <div className={styles.contactItem}>
                                    <div className={styles.contactIcon}>🕐</div>
                                    <div>
                                        <strong>Response Time</strong>
                                        <span>Within 24 hours (Mon–Sat)</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.instagramCta}>
                                <a
                                    href={settings.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    📸 Follow on Instagram
                                </a>
                            </div>
                        </div>

                        {/* Form */}
                        <div className={styles.formBox}>
                            <h3>Send a Message</h3>
                            {success ? (
                                <div className={styles.successMsg}>
                                    <span>✅</span>
                                    <h4>Message Sent!</h4>
                                    <p>Thank you! We'll get back to you within 24 hours.</p>
                                    <button onClick={() => setSuccess(false)} className="btn btn-outline-maroon" style={{ marginTop: '16px' }}>
                                        Send Another
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Name *</label>
                                        <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email *</label>
                                        <input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <div className="input-group">
                                            <span className="input-group-prefix">+91</span>
                                            <input
                                                className="form-control"
                                                name="phone"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="9876543210"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Message *</label>
                                        <textarea className="form-control" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="How can we help you?" required />
                                    </div>
                                    {error && <div className={styles.errorMsg}>{error}</div>}
                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="section" style={{ background: 'var(--gray-100)' }}>
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Common Questions</span>
                        <h2 className="section-title">Frequently Asked Questions</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.faqList}>
                        {faqs.map((faq, i) => <FAQItem key={i} faq={faq} />)}
                    </div>
                </div>
            </section>
        </div>
    );
}
