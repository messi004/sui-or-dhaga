'use client';
import { useState } from 'react';
import styles from './page.module.css';

const steps = [
    { num: '01', icon: '💬', title: 'Consultation', desc: 'Share your idea — a photo, a sketch, or just a description. We\'ll help you refine it.' },
    { num: '02', icon: '✏️', title: 'Design Approval', desc: 'We create a detailed sketch for your review. We revise until you\'re 100% happy.' },
    { num: '03', icon: '🪡', title: 'Crafting', desc: 'Our artisan hand-stitches your piece with premium threads. This takes 2-4 weeks.' },
    { num: '04', icon: '📦', title: 'Delivery', desc: 'Your piece is carefully packaged and delivered to your doorstep.' },
];

export default function CustomOrdersPage() {
    const [form, setForm] = useState({
        name: '', email: '', phone: '', design_type: '',
        size_requirements: '', budget_min: '', budget_max: '',
        deadline: '', special_instructions: '',
    });
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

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
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => {
                if (k === 'phone' && v) {
                    fd.append(k, '+91' + v);
                } else {
                    fd.append(k, v);
                }
            });
            if (image) fd.append('reference_image', image);

            const res = await fetch('/api/custom-orders', { method: 'POST', body: fd });
            const data = await res.json();
            if (data.success) {
                setSuccess(true);
                setForm({ name: '', email: '', phone: '', design_type: '', size_requirements: '', budget_min: '', budget_max: '', deadline: '', special_instructions: '' });
                setImage(null);
            } else {
                setError(data.error || 'Something went wrong. Please try again.');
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
                    <span className={styles.label}>Personalized Embroidery</span>
                    <h1>Your Story,<br /><em>Stitched in Thread</em></h1>
                    <p>Commission a one-of-a-kind embroidery piece crafted just for you</p>
                </div>
            </section>

            {/* Process */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">How It Works</span>
                        <h2 className="section-title">The Custom Order Process</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.stepsGrid}>
                        {steps.map((s, i) => (
                            <div key={s.num} className={styles.step}>
                                <div className={styles.stepNum}>{s.num}</div>
                                <div className={styles.stepIcon}>{s.icon}</div>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                                {i < steps.length - 1 && <div className={styles.stepArrow}>→</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Order Form */}
            <section className="section" style={{ background: 'var(--gray-100)' }}>
                <div className="container">
                    <div className={styles.formWrapper}>
                        <div className={styles.formHeader}>
                            <span className="section-label">Get Started</span>
                            <h2>Place Your Custom Order</h2>
                            <div className="divider" style={{ margin: '16px 0' }}></div>
                            <p>Fill in the details below and we'll get back to you within 24 hours.</p>
                        </div>

                        {success ? (
                            <div className={styles.successMsg}>
                                <span className={styles.successIcon}>✅</span>
                                <h3>Order Received!</h3>
                                <p>Thank you! We'll contact you within 24 hours to discuss your design.</p>
                                <button onClick={() => setSuccess(false)} className="btn btn-primary" style={{ marginTop: '20px' }}>
                                    Place Another Order
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label">Full Name *</label>
                                        <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email *</label>
                                        <input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label">Phone / WhatsApp</label>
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
                                        <label className="form-label">Design Type *</label>
                                        <select className="form-control" name="design_type" value={form.design_type} onChange={handleChange} required>
                                            <option value="">Select design type</option>
                                            <option value="Kashmiri Embroidery">Kashmiri Embroidery</option>
                                            <option value="Chikankari">Chikankari</option>
                                            <option value="Phulkari">Phulkari</option>
                                            <option value="Kantha">Kantha</option>
                                            <option value="Contemporary">Contemporary Design</option>
                                            <option value="Wedding Trousseau">Wedding Trousseau</option>
                                            <option value="Corporate Gift">Corporate Gift</option>
                                            <option value="Home Décor">Home Décor</option>
                                            <option value="Other">Other (describe below)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Reference Image (optional)</label>
                                    <div className={styles.fileUpload}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            id="refImage"
                                            onChange={e => setImage(e.target.files[0])}
                                            className={styles.fileInput}
                                        />
                                        <label htmlFor="refImage" className={styles.fileLabel}>
                                            <span>📎</span>
                                            {image ? image.name : 'Upload reference image (JPG, PNG, max 5MB)'}
                                        </label>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Size Requirements</label>
                                    <input className="form-control" name="size_requirements" value={form.size_requirements} onChange={handleChange} placeholder="e.g., 12x12 inches, A4 size, dupatta border..." />
                                </div>

                                <div className={styles.formRow}>
                                    <div className="form-group">
                                        <label className="form-label">Budget Range (₹)</label>
                                        <div className={styles.budgetRow}>
                                            <input className="form-control" type="number" name="budget_min" value={form.budget_min} onChange={handleChange} placeholder="Min" />
                                            <span className={styles.budgetSep}>to</span>
                                            <input className="form-control" type="number" name="budget_max" value={form.budget_max} onChange={handleChange} placeholder="Max" />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Required By (Date)</label>
                                        <input className="form-control" type="date" name="deadline" value={form.deadline} onChange={handleChange} />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Special Instructions</label>
                                    <textarea className="form-control" name="special_instructions" value={form.special_instructions} onChange={handleChange} rows={4} placeholder="Describe your vision, colors, occasion, any specific requirements..." />
                                </div>

                                {error && <div className={styles.errorMsg}>{error}</div>}

                                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                                    {loading ? 'Submitting...' : 'Submit Custom Order Request'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* What We Create */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-label">Custom Possibilities</span>
                        <h2 className="section-title">What We Can Create For You</h2>
                        <div className="divider"></div>
                    </div>
                    <div className={styles.possibilitiesGrid}>
                        {[
                            { icon: '💍', title: 'Wedding Trousseau', desc: 'Bridal dupattas, lehengas, sarees with intricate embroidery for your special day.' },
                            { icon: '🎁', title: 'Personalized Gifts', desc: 'Unique embroidered gifts for birthdays, anniversaries, and special occasions.' },
                            { icon: '🏢', title: 'Corporate Gifts', desc: 'Premium branded embroidery pieces for corporate gifting and events.' },
                            { icon: '🏠', title: 'Home Décor', desc: 'Cushion covers, table runners, wall art, and more for your home.' },
                            { icon: '👗', title: 'Fashion Pieces', desc: 'Embroidered kurtas, jackets, bags, and accessories.' },
                            { icon: '🖼️', title: 'Framed Art', desc: 'Embroidery as wall art — portraits, landscapes, and abstract pieces.' },
                        ].map(p => (
                            <div key={p.title} className={styles.possibilityCard}>
                                <span className={styles.possibilityIcon}>{p.icon}</span>
                                <h4>{p.title}</h4>
                                <p>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
