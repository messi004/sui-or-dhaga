'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/collections', label: 'Collections' },
    { href: '/custom-orders', label: 'Custom Orders' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    // Pages with dark hero sections — navbar starts transparent with white text
    const heroPages = ['/', '/about', '/collections', '/custom-orders', '/contact'];
    const isHeroPage = heroPages.includes(pathname);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        handleScroll(); // check on mount
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const isTransparent = isHeroPage && !scrolled;

    return (
        <>
            <nav className={`${styles.navbar} ${isTransparent ? styles.transparent : styles.solid}`}>
                <div className={styles.container}>
                    {/* Logo */}
                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoIcon}>✦</span>
                        <div>
                            <span className={styles.logoMain}>Sui or Dhaga</span>
                            <span className={styles.logoSub}>Handcrafted Embroidery</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className={styles.navLinks}>
                        {navLinks.map(link => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`${styles.navLink} ${pathname === link.href ? styles.active : ''} ${isTransparent ? styles.lightLink : ''}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/custom-orders" className={styles.ctaBtn}>
                                Order Now
                            </Link>
                        </li>
                    </ul>

                    {/* Hamburger */}
                    <button
                        className={`${styles.hamburger} ${isTransparent ? styles.hamburgerLight : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={menuOpen ? styles.bar1Open : ''}></span>
                        <span className={menuOpen ? styles.bar2Open : ''}></span>
                        <span className={menuOpen ? styles.bar3Open : ''}></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Drawer */}
            {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
            <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
                <div className={styles.drawerHeader}>
                    <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
                        <span className={styles.logoIcon}>✦</span>
                        <div>
                            <span className={styles.logoMain}>Sui or Dhaga</span>
                            <span className={styles.logoSub}>Handcrafted Embroidery</span>
                        </div>
                    </Link>
                    <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>✕</button>
                </div>
                <ul className={styles.drawerLinks}>
                    {navLinks.map(link => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`${styles.drawerLink} ${pathname === link.href ? styles.drawerActive : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className={styles.drawerCta}>
                    <Link href="/custom-orders" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setMenuOpen(false)}>
                        Order Now
                    </Link>
                </div>
            </div>
        </>
    );
}
