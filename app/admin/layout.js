'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './layout.module.css';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: '📊' },
    { href: '/admin/products', label: 'Products', icon: '🧵' },
    { href: '/admin/orders', label: 'Custom Orders', icon: '📋' },
    { href: '/admin/messages', label: 'Messages', icon: '💬' },
    { href: '/admin/testimonials', label: 'Testimonials', icon: '⭐' },
    { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
];

export default function AdminLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (pathname === '/admin/login') { setLoading(false); return; }
        fetch('/api/admin/session')
            .then(r => r.json())
            .then(data => {
                if (data.authenticated) {
                    setUser(data.user);
                } else {
                    router.push('/admin/login');
                }
            })
            .catch(() => router.push('/admin/login'))
            .finally(() => setLoading(false));
    }, [pathname, router]);

    const handleLogout = async () => {
        await fetch('/api/admin/session', { method: 'POST' });
        router.push('/admin/login');
    };

    if (pathname === '/admin/login') return <>{children}</>;
    if (loading) return <div className={styles.loading}><div className={styles.spinner}></div></div>;

    return (
        <div className={styles.adminLayout}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarLogo}>
                    <span>✦</span>
                    <div>
                        <strong>Sui or Dhaga</strong>
                        <small>Admin Panel</small>
                    </div>
                </div>

                <nav className={styles.sidebarNav}>
                    {navItems.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname === item.href ? styles.navActive : ''}`}
                        >
                            <span className={styles.navIcon}>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    {user && <p className={styles.userInfo}>👤 {user.username}</p>}
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        Sign Out
                    </button>
                    <Link href="/" className={styles.viewSiteBtn} target="_blank">
                        View Site ↗
                    </Link>
                </div>
            </aside>

            <main className={styles.adminMain}>
                {children}
            </main>
        </div>
    );
}
