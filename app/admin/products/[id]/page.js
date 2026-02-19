'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import styles from '../page.module.css';

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id;

    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        name: '', slug: '', description: '', price: '', category_id: '',
        material: '', care_instructions: '', delivery_days: '7',
        is_featured: false, stock: '0', sizes: '',
    });
    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Fetch categories and product data in parallel
        Promise.all([
            fetch('/api/categories').then(r => r.json()),
            fetch(`/api/products/${productId}`).then(r => r.json()),
        ]).then(([catData, prodData]) => {
            setCategories(catData.categories || []);
            if (prodData.product) {
                const p = prodData.product;
                const sizesStr = Array.isArray(p.sizes) ? p.sizes.join(', ') :
                    (typeof p.sizes === 'string' ? (() => { try { return JSON.parse(p.sizes).join(', '); } catch { return p.sizes; } })() : '');
                setForm({
                    name: p.name || '',
                    slug: p.slug || '',
                    description: p.description || '',
                    price: p.price?.toString() || '',
                    category_id: p.category_id?.toString() || '',
                    material: p.material || '',
                    care_instructions: p.care_instructions || '',
                    delivery_days: p.delivery_days?.toString() || '7',
                    is_featured: p.is_featured || false,
                    stock: p.stock?.toString() || '0',
                    sizes: sizesStr,
                });
                setExistingImages(p.images || []);
            } else {
                setError('Product not found');
            }
        }).catch(() => {
            setError('Failed to load product data');
        }).finally(() => setLoading(false));
    }, [productId]);

    const handleChange = e => {
        const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setForm(f => ({ ...f, [e.target.name]: val }));
        if (e.target.name === 'name') {
            setForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }));
        }
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            const sizes = form.sizes ? form.sizes.split(',').map(s => s.trim()).filter(Boolean) : [];
            const res = await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    sizes,
                    price: parseFloat(form.price),
                    stock: parseInt(form.stock),
                    delivery_days: parseInt(form.delivery_days),
                    category_id: form.category_id ? parseInt(form.category_id) : null,
                }),
            });
            const data = await res.json();
            if (data.product) {
                // Upload new images if any
                for (let i = 0; i < newImages.length; i++) {
                    const fd = new FormData();
                    fd.append('image', newImages[i]);
                    fd.append('is_primary', (existingImages.length === 0 && i === 0) ? 'true' : 'false');
                    await fetch(`/api/products/${productId}/images`, { method: 'POST', body: fd });
                }
                router.push('/admin/products');
            } else {
                setError(data.error || 'Failed to update product');
            }
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteImage = async (imageId) => {
        if (!confirm('Delete this image?')) return;
        try {
            await fetch(`/api/images/${imageId}`, { method: 'DELETE' });
            setExistingImages(imgs => imgs.filter(img => img.id !== imageId));
        } catch {
            alert('Failed to delete image');
        }
    };

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.loading}>Loading product...</div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Edit Product</h1>
                    <p>Update the details of your product</p>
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

                    {/* Existing Images */}
                    {existingImages.length > 0 && (
                        <div className="form-group">
                            <label className="form-label">Current Images</label>
                            <div className={styles.imagePreview}>
                                {existingImages.map(img => (
                                    <div key={img.id} className={styles.previewThumb} style={{ position: 'relative' }}>
                                        <img src={`/api/images/${img.id}`} alt="Product" />
                                        {img.is_primary && <span className={styles.primaryBadge}>Primary</span>}
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteImage(img.id)}
                                            style={{
                                                position: 'absolute', top: '4px', right: '4px',
                                                background: '#c0392b', color: '#fff', border: 'none',
                                                borderRadius: '50%', width: '22px', height: '22px',
                                                cursor: 'pointer', fontSize: '12px', lineHeight: '22px',
                                                textAlign: 'center', padding: 0,
                                            }}
                                        >✕</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* New Images Upload */}
                    <div className="form-group">
                        <label className="form-label">Add New Images</label>
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={e => setNewImages(Array.from(e.target.files))}
                            className={styles.fileInput}
                        />
                        <small className={styles.hint}>Select images to add. Max 5MB each.</small>
                        {newImages.length > 0 && (
                            <div className={styles.imagePreview}>
                                {newImages.map((img, i) => (
                                    <div key={i} className={styles.previewThumb}>
                                        <img src={URL.createObjectURL(img)} alt={img.name} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <div className={styles.formActions}>
                        <button type="button" onClick={() => router.back()} className="btn btn-outline-maroon">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={saving}>
                            {saving ? 'Saving...' : 'Update Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
