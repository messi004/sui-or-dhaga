'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ products: 0, orders: 0, messages: 0, testimonials: 0 });
    const [recentOrders, setRecentOrders] = useState([]);
    const [recentMessages, setRecentMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/products').then(r => r.json()),
            fetch('/api/custom-orders').then(r => r.json()),
            fetch('/api/contact').then(r => r.json()),
            fetch('/api/testimonials').then(r => r.json()),
        ]).then(([products, orders, messages, testimonials]) => {
            setStats({
                products: products.products?.length || 0,
                orders: orders.orders?.length || 0,
                messages: messages.messages?.length || 0,
                testimonials: testimonials.testimonials?.length || 0,
            });
            setRecentOrders((orders.orders || []).slice(0, 5));
            setRecentMessages((messages.messages || []).slice(0, 5));
        }).finally(() => setLoading(false));
    }, []);

    const statCards = [
        { label: 'Products', value: stats.products, icon: '🧵', href: '/admin/products', color: '#8B1A1A' },
        { label: 'Custom Orders', value: stats.orders, icon: '📋', href: '/admin/orders', color: '#C9A84C' },
        { label: 'Messages', value: stats.messages, icon: '💬', href: '/admin/messages', color: '#4A3728' },
        { label: 'Testimonials', value: stats.testimonials, icon: '⭐', href: '/admin/testimonials', color: '#2C6B3A' },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's what's happening with your store.</p>
                </div>
                <Link href="/admin/products/new" className="btn btn-primary">
                    + Add Product
                </Link>
            </div>

            {/* Stats */}
            <div className={styles.statsGrid}>
                {statCards.map(s => (
                    <Link key={s.label} href={s.href} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ background: `${s.color}15`, color: s.color }}>
                            {s.icon}
                        </div>
                        <div>
                            <div className={styles.statValue}>{loading ? '—' : s.value}</div>
                            <div className={styles.statLabel}>{s.label}</div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className={styles.grid2}>
                {/* Recent Orders */}
                <div className={styles.tableCard}>
                    <div className={styles.tableHeader}>
                        <h3>Recent Custom Orders</h3>
                        <Link href="/admin/orders" className={styles.viewAll}>View All →</Link>
                    </div>
                    {recentOrders.length === 0 ? (
                        <div className={styles.empty}>No orders yet</div>
                    ) : (
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Design</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(o => (
                                    <tr key={o.id}>
                                        <td>{o.name}</td>
                                        <td>{o.design_type || '—'}</td>
                                        <td>
                                            <span className={`${styles.badge} ${styles[`badge_${o.status}`]}`}>
                                                {o.status}
                                            </span>
                                        </td>
                                        <td>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Recent Messages */}
                <div className={styles.tableCard}>
                    <div className={styles.tableHeader}>
                        <h3>Recent Messages</h3>
                        <Link href="/admin/messages" className={styles.viewAll}>View All →</Link>
                    </div>
                    {recentMessages.length === 0 ? (
                        <div className={styles.empty}>No messages yet</div>
                    ) : (
                        <div className={styles.messageList}>
                            {recentMessages.map(m => (
                                <div key={m.id} className={styles.messageItem}>
                                    <div className={styles.messageAvatar}>{m.name?.charAt(0)}</div>
                                    <div className={styles.messageInfo}>
                                        <strong>{m.name}</strong>
                                        <span>{m.email}</span>
                                        <p>{m.message?.substring(0, 60)}...</p>
                                    </div>
                                    <span className={styles.messageDate}>
                                        {new Date(m.created_at).toLocaleDateString('en-IN')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.quickActions}>
                <h3>Quick Actions</h3>
                <div className={styles.actionGrid}>
                    <Link href="/admin/products/new" className={styles.actionBtn}>
                        <span>➕</span> Add New Product
                    </Link>
                    <Link href="/admin/orders" className={styles.actionBtn}>
                        <span>📋</span> View All Orders
                    </Link>
                    <Link href="/admin/messages" className={styles.actionBtn}>
                        <span>💬</span> Read Messages
                    </Link>
                    <Link href="/admin/testimonials" className={styles.actionBtn}>
                        <span>⭐</span> Manage Reviews
                    </Link>
                </div>
            </div>
        </div>
    );
}
