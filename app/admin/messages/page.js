'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function AdminMessagesPage() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        fetch('/api/contact')
            .then(r => r.json())
            .then(d => setMessages(d.messages || []))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Messages</h1>
                    <p>{messages.length} messages received</p>
                </div>
            </div>

            <div className={styles.layout}>
                <div className={styles.messageList}>
                    {loading ? (
                        <div className={styles.empty}>Loading...</div>
                    ) : messages.length === 0 ? (
                        <div className={styles.empty}><span>💬</span><p>No messages yet</p></div>
                    ) : messages.map(m => (
                        <div
                            key={m.id}
                            className={`${styles.messageCard} ${selected?.id === m.id ? styles.selected : ''}`}
                            onClick={() => setSelected(m)}
                        >
                            <div className={styles.msgTop}>
                                <div className={styles.avatar}>{m.name?.charAt(0)}</div>
                                <div className={styles.msgInfo}>
                                    <strong>{m.name}</strong>
                                    <span>{m.email}</span>
                                </div>
                                <span className={styles.msgDate}>{new Date(m.created_at).toLocaleDateString('en-IN')}</span>
                            </div>
                            <p className={styles.msgPreview}>{m.message?.substring(0, 80)}...</p>
                        </div>
                    ))}
                </div>

                <div className={styles.messageDetail}>
                    {selected ? (
                        <div>
                            <div className={styles.detailHeader}>
                                <div className={styles.avatarLg}>{selected.name?.charAt(0)}</div>
                                <div>
                                    <h3>{selected.name}</h3>
                                    <span>{selected.email}</span>
                                    {selected.phone && <span> · {selected.phone}</span>}
                                </div>
                            </div>
                            <div className={styles.messageBody}>
                                <p>{selected.message}</p>
                            </div>
                            <div className={styles.replyBtns}>
                                <a href={`mailto:${selected.email}?subject=Re: Your message to Sui or Dhaga`} className="btn btn-primary">
                                    📧 Reply via Email
                                </a>
                                {selected.phone && (
                                    <a href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-maroon">
                                        💬 WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className={styles.noSelection}>
                            <span>👈</span>
                            <p>Select a message to read</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
