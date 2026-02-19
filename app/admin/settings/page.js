'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState({
        email: '',
        whatsapp: '',
        instagram_url: '',
        instagram_handle: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetch('/api/settings')
            .then(r => r.json())
            .then(d => {
                if (d.settings) {
                    setSettings(prev => ({ ...prev, ...d.settings }));
                }
            })
            .finally(() => setLoading(false));
    }, []);

    const handleSubmit = async e => {
        e.preventDefault();
        setSaving(true);
        setSaved(false);
        try {
            const res = await fetch('/api/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings }),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch {
            alert('Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    if (loading) return <div className={styles.page}><div className={styles.loading}>Loading...</div></div>;

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Site Settings</h1>
                    <p>Manage your contact information displayed on the website</p>
                </div>
            </div>

            <div className={styles.card}>
                <form onSubmit={handleSubmit}>
                    <h3 className={styles.sectionTitle}>📧 Contact Information</h3>

                    <div className={styles.formGrid}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                className="form-control"
                                type="email"
                                value={settings.email}
                                onChange={e => handleChange('email', e.target.value)}
                                placeholder="hello@suiordhaga.com"
                            />
                            <small className={styles.hint}>Displayed in footer and contact page</small>
                        </div>

                        <div className="form-group">
                            <label className="form-label">WhatsApp Number</label>
                            <input
                                className="form-control"
                                value={settings.whatsapp}
                                onChange={e => handleChange('whatsapp', e.target.value)}
                                placeholder="919999999999"
                            />
                            <small className={styles.hint}>Include country code, no + sign (e.g., 919876543210)</small>
                        </div>
                    </div>

                    <h3 className={styles.sectionTitle} style={{ marginTop: '32px' }}>📸 Instagram</h3>

                    <div className={styles.formGrid}>
                        <div className="form-group">
                            <label className="form-label">Instagram Profile URL</label>
                            <input
                                className="form-control"
                                value={settings.instagram_url}
                                onChange={e => handleChange('instagram_url', e.target.value)}
                                placeholder="https://www.instagram.com/yourusername"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Instagram Handle</label>
                            <input
                                className="form-control"
                                value={settings.instagram_handle}
                                onChange={e => handleChange('instagram_handle', e.target.value)}
                                placeholder="@suii_or_dhagaa"
                            />
                            <small className={styles.hint}>Displayed in footer (e.g., @suii_or_dhagaa)</small>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        {saved && <span className={styles.savedMsg}>✅ Settings saved successfully!</span>}
                        <button type="submit" className="btn btn-primary" disabled={saving}>
                            {saving ? 'Saving...' : 'Save Settings'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
