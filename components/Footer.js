'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    const [settings, setSettings] = useState({
        email: 'hello@suiordhaga.com',
        whatsapp: '919999999999',
        instagram_url: 'https://www.instagram.com/suii_or_dhagaa',
        instagram_handle: '@suii_or_dhagaa',
    });

    useEffect(() => {
        fetch('/api/settings')
            .then(r => r.json())
            .then(d => {
                if (d.settings) setSettings(prev => ({ ...prev, ...d.settings }));
            })
            .catch(() => { });
    }, []);

    return (
        <footer className={styles.footer}>
            <div className={styles.topBar}>
                <div className={styles.container}>
                    <div className={styles.brand}>
                        <span className={styles.logoIcon}>✦</span>
                        <div>
                            <span className={styles.logoMain}>Sui or Dhaga</span>
                            <span className={styles.logoSub}>Handcrafted Embroidery</span>
                        </div>
                    </div>
                    <p className={styles.tagline}>
                        Every thread tells a story, every stitch is an art.
                    </p>
                </div>
            </div>

            <div className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.col}>
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link href="/">Home</Link></li>
                                <li><Link href="/about">About Us</Link></li>
                                <li><Link href="/collections">Collections</Link></li>
                                <li><Link href="/custom-orders">Custom Orders</Link></li>
                                <li><Link href="/contact">Contact</Link></li>
                            </ul>
                        </div>

                        <div className={styles.col}>
                            <h4>Collections</h4>
                            <ul>
                                <li><Link href="/collections/traditional-embroidery">Traditional Embroidery</Link></li>
                                <li><Link href="/collections/contemporary-designs">Contemporary Designs</Link></li>
                                <li><Link href="/collections/custom-orders">Custom Orders</Link></li>
                            </ul>
                        </div>

                        <div className={styles.col}>
                            <h4>Contact Us</h4>
                            <ul className={styles.contactList}>
                                <li>
                                    <span>📧</span>
                                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                                </li>
                                <li>
                                    <span>📱</span>
                                    <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer">
                                        WhatsApp Us
                                    </a>
                                </li>
                                <li>
                                    <span>📸</span>
                                    <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer">
                                        {settings.instagram_handle}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className={styles.col}>
                            <h4>Follow Us</h4>
                            <div className={styles.social}>
                                <a
                                    href={settings.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.socialBtn}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                    Instagram
                                </a>
                            </div>
                            <p className={styles.note}>
                                DM us on Instagram for quick inquiries!
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.container}>
                    <p>© 2026 Suii or Dhagaa. All rights reserved. Made with ❤️ and thread.</p>
                    <div className={styles.bottomLinks}>
                        <Link href="/contact#faq">FAQ</Link>
                        <Link href="/contact#faq">Shipping Policy</Link>
                        <Link href="/contact#faq">Returns</Link>
                    </div>
                </div>
                <div className={styles.creditLine}>
                    <p>Design & Development by <a href="https://messidev.in" target="_blank" rel="noopener noreferrer">Messi</a></p>
                </div>
            </div>
        </footer>
    );
}
