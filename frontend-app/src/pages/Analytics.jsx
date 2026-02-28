import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function Analytics() {
    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: '90px' }}
        >
            <div style={{ padding: '32px 24px 24px' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Spending Insights</h1>
                <p style={{ color: 'var(--text-muted)' }}>February 2026</p>
            </div>

            <motion.div variants={containerVariants} initial="hidden" animate="show" style={{ padding: '0 24px' }}>

                {/* Dynamic Chart Mockup */}
                <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '24px', borderRadius: '24px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                        <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Spend</div>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>₦42,500</div>
                        </div>
                        <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '6px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <TrendingUp size={16} /> +12%
                        </div>
                    </div>

                    {/* CSS Bar Chart Mock */}
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '120px', gap: '8px' }}>
                        {[40, 70, 45, 90, 60, 110, 85].map((h, i) => (
                            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <motion.div
                                    initial={{ height: 0 }} animate={{ height: `${h}px` }} transition={{ duration: 1, type: 'spring', delay: i * 0.1 }}
                                    style={{ width: '100%', background: i === 5 ? 'var(--primary)' : 'var(--bg-surface-light)', borderRadius: '6px', minHeight: '10px' }}
                                />
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Categories */}
                <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '16px' }}>Top Categories</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[
                        { name: 'Food & Dining', amount: 18500, percent: 45, color: '#f59e0b' },
                        { name: 'Transport', amount: 12000, percent: 30, color: 'var(--primary)' },
                        { name: 'Subscriptions', amount: 8000, percent: 15, color: 'var(--accent)' },
                        { name: 'Airtime', amount: 4000, percent: 10, color: 'var(--success)' },
                    ].map((cat, i) => (
                        <motion.div variants={itemVariants} key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: '500' }}>
                                <span>{cat.name}</span>
                                <span>₦{cat.amount.toLocaleString()}</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'var(--bg-surface-light)', borderRadius: '4px', overflow: 'hidden' }}>
                                <motion.div
                                    initial={{ width: 0 }} animate={{ width: `${cat.percent}%` }} transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                    style={{ height: '100%', background: cat.color, borderRadius: '4px' }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

            </motion.div>

            <BottomNav />
        </motion.div>
    );
}
