'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = () => {
        fetch('/api/products')
            .then(r => r.json())
            .then(d => setProducts(d.products || []))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleDelete = async (id, name) => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
        fetchProducts();
    };

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Products</h1>
                    <p>{products.length} products in your store</p>
                </div>
                <Link href="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
            </div>

            {loading ? (
                <div className={styles.loading}>Loading...</div>
            ) : products.length === 0 ? (
                <div className={styles.empty}>
                    <span>🧵</span>
                    <h3>No products yet</h3>
                    <p>Add your first product to get started.</p>
                    <Link href="/admin/products/new" className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
                        Add First Product
                    </Link>
                </div>
            ) : (
                <div className={styles.tableCard}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Featured</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p.id}>
                                    <td>
                                        <div className={styles.productName}>
                                            <div className={styles.productThumb}>
                                                {p.primary_image_id ? (
                                                    <img src={`/api/images/${p.primary_image_id}`} alt={p.name} />
                                                ) : (
                                                    <span>🧵</span>
                                                )}
                                            </div>
                                            <div>
                                                <strong>{p.name}</strong>
                                                <small>{p.slug}</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{p.category_name || '—'}</td>
                                    <td>₹{Number(p.price).toLocaleString('en-IN')}</td>
                                    <td>
                                        <span className={p.stock > 0 ? styles.inStock : styles.outStock}>
                                            {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                                        </span>
                                    </td>
                                    <td>{p.is_featured ? '✅' : '—'}</td>
                                    <td>
                                        <div className={styles.actions}>
                                            <Link href={`/admin/products/${p.id}`} className={styles.editBtn}>Edit</Link>
                                            <button onClick={() => handleDelete(p.id, p.name)} className={styles.deleteBtn}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
