
'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function AdminOrdersPage() {
    const [activeTab, setActiveTab] = useState('custom'); // 'custom' or 'direct'
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        setLoading(true);
        setSelected(null);
        const endpoint = activeTab === 'custom' ? '/api/custom-orders' : '/api/orders';

        fetch(endpoint)
            .then(r => r.json())
            .then(d => setOrders(d.orders || []))
            .catch(e => console.error(e))
            .finally(() => setLoading(false));
    }, [activeTab]);

    const updateStatus = async (id, status) => {
        const endpoint = activeTab === 'custom' ? `/api/custom-orders/${id}` : `/api/orders/${id}`;

        // Optimistic update
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
        if (selected?.id === id) setSelected({ ...selected, status });

        try {
            const res = await fetch(endpoint, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (!res.ok) throw new Error('Failed to update');
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
            // Revert optimistic update? or just let it be for now since we have a refresh on tab change
        }
    };

    const statusOptions = activeTab === 'custom'
        ? ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled']
        : ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Orders</h1>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'custom' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('custom')}
                        >
                            Custom Orders
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'direct' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('direct')}
                        >
                            Direct Orders
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.layout}>
                <div className={styles.orderList}>
                    {loading ? (
                        <div className={styles.empty}>Loading...</div>
                    ) : orders.length === 0 ? (
                        <div className={styles.empty}>
                            <span>📋</span>
                            <p>No {activeTab} orders yet</p>
                        </div>
                    ) : orders.map(o => (
                        <div
                            key={o.id}
                            className={`${styles.orderCard} ${selected?.id === o.id ? styles.orderSelected : ''}`}
                            onClick={() => setSelected(o)}
                        >
                            <div className={styles.orderTop}>
                                <strong>{o.customer_name || o.name}</strong>
                                <span className={`${styles.badge} ${styles[`badge_${o.status}`]}`}>{o.status}</span>
                            </div>
                            <p className={styles.orderDesign}>
                                {activeTab === 'custom' ? (o.design_type || 'Design not specified') : (o.product_name || 'Product')}
                            </p>
                            <div className={styles.orderMeta}>
                                <span>📧 {o.email || o.customer_email}</span>
                                <span>{new Date(o.created_at).toLocaleDateString('en-IN')}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.orderDetail}>
                    {selected ? (
                        <div>
                            <div className={styles.detailHeader}>
                                <h3>{selected.customer_name || selected.name}</h3>
                                <div className={styles.statusBtns}>
                                    {statusOptions.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => updateStatus(selected.id, s)}
                                            className={`${styles.statusBtn} ${selected.status === s ? styles.statusBtnActive : ''}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.detailGrid}>
                                <div className={styles.detailItem}>
                                    <label>Email</label>
                                    <span>{selected.email || selected.customer_email}</span>
                                </div>
                                <div className={styles.detailItem}>
                                    <label>Phone</label>
                                    <span>{selected.phone || selected.customer_phone || '—'}</span>
                                </div>

                                {activeTab === 'custom' ? (
                                    <>
                                        <div className={styles.detailItem}><label>Design Type</label><span>{selected.design_type || '—'}</span></div>
                                        <div className={styles.detailItem}><label>Size</label><span>{selected.size_requirements || '—'}</span></div>
                                        <div className={styles.detailItem}><label>Budget</label><span>{selected.budget_min ? `₹${selected.budget_min} – ₹${selected.budget_max}` : '—'}</span></div>
                                        <div className={styles.detailItem}><label>Deadline</label><span>{selected.deadline ? new Date(selected.deadline).toLocaleDateString('en-IN') : '—'}</span></div>
                                    </>
                                ) : (
                                    <>
                                        <div className={styles.detailItem}><label>Product</label><span>{selected.product_name}</span></div>
                                        <div className={styles.detailItem}><label>Price</label><span>₹{selected.product_price}</span></div>
                                        <div className={styles.detailItem}><label>Shipping Address</label><span>{selected.shipping_address}</span></div>
                                    </>
                                )}
                            </div>

                            {selected.special_instructions && (
                                <div className={styles.detailFull}>
                                    <label>Special Instructions</label>
                                    <p>{selected.special_instructions}</p>
                                </div>
                            )}

                            <div className={styles.replyBtns}>
                                <a href={`mailto:${selected.email || selected.customer_email}?subject=Re: Your Order at Sui or Dhaga`} className="btn btn-primary">
                                    📧 Reply via Email
                                </a>
                                {(selected.phone || selected.customer_phone) && (
                                    <a href={`https://wa.me/${(selected.phone || selected.customer_phone).replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-maroon">
                                        💬 WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className={styles.noSelection}>
                            <span>👈</span>
                            <p>Select an order to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
