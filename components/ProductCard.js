'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
    const [hovered, setHovered] = useState(false);

    const imageUrl = product.primary_image_id
        ? `/api/images/${product.primary_image_id}`
        : '/placeholder.svg';

    return (
        <div
            className={styles.card}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className={styles.imageWrapper}>
                <img
                    src={imageUrl}
                    alt={product.name}
                    className={styles.image}
                />
                <div className={`${styles.overlay} ${hovered ? styles.overlayVisible : ''}`}>
                    <Link
                        href={`/collections/${product.category_slug || 'all'}/${product.slug}`}
                        className={styles.quickView}
                    >
                        Quick View
                    </Link>
                </div>
                {product.is_featured && (
                    <span className={styles.badge}>Featured</span>
                )}
            </div>

            <div className={styles.info}>
                {product.category_name && (
                    <span className={styles.category}>{product.category_name}</span>
                )}
                <h3 className={styles.name}>{product.name}</h3>
                <div className={styles.footer}>
                    <span className={styles.price}>₹{Number(product.price).toLocaleString('en-IN')}</span>
                    <Link
                        href={`/collections/${product.category_slug || 'all'}/${product.slug}`}
                        className={styles.viewBtn}
                    >
                        View →
                    </Link>
                </div>
            </div>
        </div>
    );
}
