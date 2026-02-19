'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../page.module.css';

export default function NewProductPage() {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        name: '', slug: '', description: '', price: '', category_id: '',
        material: '', care_instructions: '', delivery_days: '7',
        is_featured: false, stock: '0', sizes: '',
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('/api/categories').then(r => r.json()).then(d => setCategories(d.categories || []));
    }, []);

    const handleChange = e => {
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setForm(f => ({ ...f, [e.target.name]: val }));
        if (e.target.name === 'name') {
            setForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }));
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const sizes = form.sizes ? form.sizes.split(',').map(s => s.trim()).filter(Boolean) : [];
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, sizes, price: parseFloat(form.price), stock: parseInt(form.stock), delivery_days: parseInt(form.delivery_days) }),
            });
            const data = await res.json();
            if (data.product) {
                // Upload images
                for (let i = 0; i < images.length; i++) {
                    const fd = new FormData();
                    fd.append('image', images[i]);
                    fd.append('is_primary', i === 0 ? 'true' : 'false');
                    await fetch(`/api/products/${data.product.id}/images`, { method: 'POST', body: fd });
                }
                router.push('/admin/products');
            } else {
                setError(data.error || 'Failed to create product');
            }
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Add New Product</h1>
                    <p>Fill in the details to add a new product to your store</p>
                </div>
                <button onClick={() => router.back()} className="btn btn-outline-maroon">← Back</button>
            </div>

            <div className={styles.formCard}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGrid}>
                        <div className="form-group">
                            <label className="form-label">Product Name *</label>
                            <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="e.g., Kashmiri Floral Dupatta" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">URL Slug</label>
                            <input className="form-control" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe the product..." />
                    </div>

                    <div className={styles.formGrid}>
                        <div className="form-group">
                            <label className="form-label">Price (₹) *</label>
                            <input className="form-control" type="number" name="price" value={form.price} onChange={handleChange} placeholder="2500" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select className="form-control" name="category_id" value={form.category_id} onChange={handleChange}>
                                <option value="">Select category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className={styles.formGrid}>
                        <div className="form-group">
                            <label className="form-label">Stock Quantity</label>
                            <input className="form-control" type="number" name="stock" value={form.stock} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Delivery Days</label>
                            <input className="form-control" type="number" name="delivery_days" value={form.delivery_days} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Available Sizes (comma-separated)</label>
                        <input className="form-control" name="sizes" value={form.sizes} onChange={handleChange} placeholder="Small, Medium, Large, XL" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Material</label>
                        <input className="form-control" name="material" value={form.material} onChange={handleChange} placeholder="e.g., Pure silk with silk threads" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Care Instructions</label>
                        <textarea className="form-control" name="care_instructions" value={form.care_instructions} onChange={handleChange} rows={2} placeholder="e.g., Dry clean only, store flat..." />
                    </div>

                    <div className="form-group">
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} />
                            <span>Mark as Featured Product</span>
                        </label>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Product Images</label>
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={e => setImages(Array.from(e.target.files))}
                            className={styles.fileInput}
                        />
                        <small className={styles.hint}>First image will be the primary image. Max 5MB each.</small>
                        {images.length > 0 && (
                            <div className={styles.imagePreview}>
                                {images.map((img, i) => (
                                    <div key={i} className={styles.previewThumb}>
                                        <img src={URL.createObjectURL(img)} alt={img.name} />
                                        {i === 0 && <span className={styles.primaryBadge}>Primary</span>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <div className={styles.formActions}>
                        <button type="button" onClick={() => router.back()} className="btn btn-outline-maroon">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Saving...' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
