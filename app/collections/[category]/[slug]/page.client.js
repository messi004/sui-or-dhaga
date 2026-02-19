'use client';
import { useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

export default function ProductPageClient({ product, images, relatedProducts }) {
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        shipping_address: ''
    });
    const [orderStatus, setOrderStatus] = useState(null); // null, 'success', 'error'

    const mainImage = images.length > 0 ? `/api/images/${images[0].id}` : '/placeholder.svg';
    const [activeImage, setActiveImage] = useState(mainImage);

    const handleBuyNow = () => {
        setShowModal(true);
    };

    const handleChange = (e) => {
        // Strict phone number validation: only digits, max 10
        if (e.target.name === 'customer_phone') {
            const val = e.target.value.replace(/\D/g, '').slice(0, 10);
            setFormData({ ...formData, customer_phone: val });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setOrderStatus(null);

        // Validation
        if (formData.customer_phone.length !== 10) {
            setOrderStatus('error-phone');
            setLoading(false);
            return;
        }

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    product_id: product.id,
                    ...formData,
                    customer_phone: '+91' + formData.customer_phone
                })
            });

            if (res.ok) {
                setOrderStatus('success');
                setTimeout(() => {
                    setShowModal(false);
                    setFormData({ customer_name: '', customer_email: '', customer_phone: '', shipping_address: '' });
                    setOrderStatus(null);
                }, 3000);
            } else {
                setOrderStatus('error');
            }
        } catch (error) {
            setOrderStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className="container">
                <div className={styles.wrapper}>
                    {/* Gallery */}
                    <div className={styles.gallery}>
                        <div className={styles.mainImage}>
                            <img src={activeImage} alt={product.name} />
                        </div>
                        {images.length > 1 && (
                            <div className={styles.thumbnails}>
                                {images.map((img, i) => (
                                    <div
                                        key={img.id}
                                        className={`${styles.thumbnail} ${activeImage.includes(img.id) ? styles.active : ''}`}
                                        onClick={() => setActiveImage(`/api/images/${img.id}`)}
                                    >
                                        <img src={`/api/images/${img.id}`} alt={`${product.name} view ${i + 1}`} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className={styles.info}>
                        <Link href={`/collections/${product.category_slug}`} className={styles.category}>
                            {product.category_name}
                        </Link>
                        <h1 className={styles.title}>{product.name}</h1>
                        <div className={styles.price}>₹{Number(product.price).toLocaleString('en-IN')}</div>

                        <div className={styles.description}>
                            <p>{product.description}</p>
                        </div>

                        <div className={styles.meta}>
                            {product.material && (
                                <div className={styles.metaItem}>
                                    <h4>Material</h4>
                                    <p>{product.material}</p>
                                </div>
                            )}
                            {product.delivery_days && (
                                <div className={styles.metaItem}>
                                    <h4>Delivery</h4>
                                    <p>{product.delivery_days} - {product.delivery_days + 3} Days</p>
                                </div>
                            )}
                            {product.care_instructions && (
                                <div className={styles.metaItem}>
                                    <h4>Care</h4>
                                    <p>{product.care_instructions}</p>
                                </div>
                            )}
                        </div>

                        <div className={styles.actions}>
                            <button onClick={handleBuyNow} className={styles.buyBtn}>
                                🛍️ Buy Now
                            </button>
                            <Link href="/custom-orders" className="btn btn-outline">
                                Customize This
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className={styles.related}>
                        <div className={styles.relatedHeader}>
                            <h3>You May Also Like</h3>
                        </div>
                        <div className={styles.relatedGrid}>
                            {relatedProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Order Modal */}
            {showModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <button className={styles.closeBtn} onClick={() => setShowModal(false)}>×</button>
                        <h2>Place Your Order</h2>
                        <p className={styles.modalProduct}>{product.name} - ₹{Number(product.price).toLocaleString('en-IN')}</p>

                        {orderStatus === 'success' ? (
                            <div className={styles.successMessage}>
                                ✅ Order placed successfully! We will contact you shortly.
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="customer_name"
                                        required
                                        value={formData.customer_name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="customer_email"
                                        required
                                        value={formData.customer_email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Phone Number</label>
                                    <div className="input-group">
                                        <span className="input-group-prefix">+91</span>
                                        <input
                                            type="tel"
                                            name="customer_phone"
                                            required
                                            value={formData.customer_phone}
                                            onChange={handleChange}
                                            placeholder="9876543210"
                                            className="form-control"
                                        />
                                    </div>
                                    {orderStatus === 'error-phone' && <p className={styles.error} style={{ marginTop: '5px' }}>Please enter a valid 10-digit phone number.</p>}
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Shipping Address</label>
                                    <textarea
                                        name="shipping_address"
                                        required
                                        rows="3"
                                        value={formData.shipping_address}
                                        onChange={handleChange}
                                        placeholder="Full address including pincode"
                                    ></textarea>
                                </div>

                                {orderStatus === 'error' && <p className={styles.error}>Something went wrong. Please try again.</p>}

                                <button type="submit" className={styles.submitBtn} disabled={loading}>
                                    {loading ? 'Placing Order...' : 'Confirm Order'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
