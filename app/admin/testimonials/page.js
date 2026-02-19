'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function AdminTestimonialsPage() {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ customer_name: '', review_text: '', rating: '5' });
    const [adding, setAdding] = useState(false);

    const fetchTestimonials = () => {
        fetch('/api/testimonials')
            .then(r => r.json())
            .then(d => setTestimonials(d.testimonials || []))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchTestimonials(); }, []);

    const handleAdd = async e => {
        e.preventDefault();
        setAdding(true);
        await fetch('/api/testimonials', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form, rating: parseInt(form.rating) }),
        });
        setForm({ customer_name: '', review_text: '', rating: '5' });
        fetchTestimonials();
        setAdding(false);
    };

    const handleDelete = async id => {
        if (!confirm('Delete this testimonial?')) return;
        await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
        fetchTestimonials();
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Testimonials</h1>
                    <p>{testimonials.length} customer reviews</p>
                </div>
            </div>

            <div className={styles.layout}>
                {/* Add Form */}
                <div className={styles.addCard}>
                    <h3>Add Testimonial</h3>
                    <form onSubmit={handleAdd}>
                        <div className="form-group">
                            <label className="form-label">Customer Name *</label>
                            <input className="form-control" value={form.customer_name} onChange={e => setForm(f => ({ ...f, customer_name: e.target.value }))} placeholder="Customer name" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Review *</label>
                            <textarea className="form-control" value={form.review_text} onChange={e => setForm(f => ({ ...f, review_text: e.target.value }))} rows={4} placeholder="Customer review..." required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Rating</label>
                            <select className="form-control" value={form.rating} onChange={e => setForm(f => ({ ...f, rating: e.target.value }))}>
                                {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={adding}>
                            {adding ? 'Adding...' : 'Add Testimonial'}
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className={styles.testimonialList}>
                    {loading ? (
                        <div className={styles.empty}>Loading...</div>
                    ) : testimonials.length === 0 ? (
                        <div className={styles.empty}><span>⭐</span><p>No testimonials yet</p></div>
                    ) : testimonials.map(t => (
                        <div key={t.id} className={styles.testimonialCard}>
                            <div className={styles.tTop}>
                                <div className={styles.tAvatar}>{t.customer_name?.charAt(0)}</div>
                                <div>
                                    <strong>{t.customer_name}</strong>
                                    <div className={styles.stars}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                                </div>
                                <button onClick={() => handleDelete(t.id)} className={styles.deleteBtn}>✕</button>
                            </div>
                            <p className={styles.tReview}>"{t.review_text}"</p>
                            <span className={styles.tDate}>{new Date(t.created_at).toLocaleDateString('en-IN')}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
