import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, QrCode, CreditCard, MoreHorizontal, ArrowUpRight, ArrowDownLeft, X, CheckCircle, Bell, User, Copy, Share2, Repeat2, Download, Smartphone, Wifi, Lightbulb, Tv, Droplet, GraduationCap, Plane, Dices, TrendingUp, PiggyBank, Banknote, ShieldCheck } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function Dashboard() {
    const [balance, setBalance] = useState(150000.50);
    const [activeModal, setActiveModal] = useState(null); // 'send', 'qr', 'receive', 'cards', 'tx_detail', 'more'
    const [selectedTx, setSelectedTx] = useState(null);
    const [sendForm, setSendForm] = useState({ account: '', amount: '' });
    const [isSending, setIsSending] = useState(false);
    const [txResult, setTxResult] = useState(null);

    const [transactions, setTransactions] = useState([
        { id: 1, title: 'Netflix Subscription', date: 'Today, 14:24', amount: -6500, type: 'sent', status: 'COMPLETED', ref: 'NFX-128383921' },
        { id: 2, title: 'Salary Deposit', date: 'Yesterday, 09:00', amount: 850000, type: 'received', status: 'COMPLETED', ref: 'Wema-SAL-2026' },
        { id: 3, title: 'Grocery Store NBO', date: 'Oct 24, 18:32', amount: -12400, type: 'sent', status: 'COMPLETED', ref: 'POS-NIBSS-92' },
        { id: 4, title: 'Airtime Top-Up', date: 'Oct 22, 10:15', amount: -2000, type: 'sent', status: 'COMPLETED', ref: 'MTN-12942' },
    ]);

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
    };

    const modalVariants = {
        hidden: { y: '100%', opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: 'spring', damping: 25, stiffness: 200 } },
        exit: { y: '100%', opacity: 0, transition: { duration: 0.2 } }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        setIsSending(true);
        setTxResult(null);

        try {
            const response = await fetch('http://localhost:8080/api/v1/transaction', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: parseFloat(sendForm.amount),
                    currency: 'NGN',
                    source_account: 'ACC_838383',
                    target_account: sendForm.account,
                    type: 'ACCOUNT_TO_ACCOUNT'
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail?.error || data.error || 'Transaction failed');
            }

            setTxResult({ success: true, message: 'Transfer successful', data: data.transaction });
            setBalance(prev => prev - parseFloat(sendForm.amount));

            setTransactions([{
                id: data.transaction.id,
                title: `Transfer to ${sendForm.account}`,
                date: 'Just now',
                amount: -parseFloat(sendForm.amount),
                type: 'sent',
                status: data.transaction.status,
                ref: data.transaction.reference || 'N/A'
            }, ...transactions]);

        } catch (err) {
            setTxResult({ success: false, message: err.message });
        } finally {
            setIsSending(false);
            if (!txResult || txResult.success) {
                setTimeout(() => {
                    setActiveModal(null);
                    setTxResult(null);
                    setSendForm({ account: '', amount: '' });
                }, 3000);
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', overflowX: 'hidden' }}
        >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User color="white" size={20} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Good Evening,</div>
                        <div style={{ fontWeight: '600' }}>Freda E.</div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => window.location.href = '/agent'} style={{ padding: '8px 12px', borderRadius: '12px', background: 'var(--bg-surface-light)', border: '1px solid var(--border)', color: 'white', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer' }}>
                        Agent Hub
                    </button>
                    <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--bg-surface-light)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
                        <Bell size={20} />
                    </button>
                </div>
            </div>

            {/* Hero Balance Card (PayPal / Paystack blend) */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                style={{ margin: '0 24px 24px', padding: '32px 24px', borderRadius: '32px', background: 'linear-gradient(135deg, #09a59a 0%, #0070ba 100%)', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0, 112, 186, 0.3)', flexShrink: 0 }}
            >
                <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(30px)', zIndex: 0 }}></div>

                <div style={{ position: 'relative', zIndex: 1, color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: '500' }}>Available Balance</div>
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'baseline', gap: '4px', color: '#ffffff' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: '600' }}>₦</span>
                    <span style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-1px' }}>{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div style={{ position: 'relative', zIndex: 1, marginTop: '16px', display: 'flex', gap: '12px' }}>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', backdropFilter: 'blur(10px)', color: '#ffffff' }}>ID: ACC_838383</span>
                </div>
            </motion.div>

            {/* Action Grid (Wema / Paga style icons) */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', padding: '0 24px', marginBottom: '32px', flexShrink: 0 }}
            >
                {[
                    { icon: <Send size={24} />, label: 'Send', color: 'var(--primary)', onClick: () => setActiveModal('send') },
                    { icon: <ArrowDownLeft size={24} />, label: 'Receive', color: 'var(--success)', onClick: () => setActiveModal('receive') },
                    { icon: <CreditCard size={24} />, label: 'Cards', color: 'var(--accent)', onClick: () => setActiveModal('cards') },
                    { icon: <MoreHorizontal size={24} />, label: 'More', color: 'var(--text-muted)', onClick: () => setActiveModal('more') }
                ].map((action, i) => (
                    <motion.div variants={itemVariants} key={i} onClick={action.onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -4, boxShadow: `0 12px 24px ${action.color}40` }}
                            whileTap={{ scale: 0.95 }}
                            style={{ width: '60px', height: '60px', borderRadius: '20px', background: 'var(--bg-surface-light)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: action.color, boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }}
                        >
                            {action.icon}
                        </motion.div>
                        <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-main)' }}>{action.label}</span>
                    </motion.div>
                ))}
            </motion.div>

            {/* Transactions (Clean list style) */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ flexGrow: 1, background: 'var(--bg-surface)', borderTopLeftRadius: '40px', borderTopRightRadius: '40px', padding: '32px 24px', boxShadow: '0 -10px 40px rgba(0,0,0,0.5)' }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Recent Activity</h2>
                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer' }}>See All</span>
                </div>

                <motion.div variants={containerVariants} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '60px' }}>
                    {transactions.map(tx => (
                        <motion.div
                            variants={itemVariants} key={tx.id}
                            onClick={() => { setSelectedTx(tx); setActiveModal('tx_detail'); }}
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '16px', background: tx.type === 'sent' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tx.type === 'sent' ? 'var(--danger)' : 'var(--success)' }}>
                                    {tx.type === 'sent' ? <ArrowUpRight size={24} /> : <ArrowDownLeft size={24} />}
                                </div>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '1rem', marginBottom: '4px' }}>{tx.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{tx.date} • <span style={{ color: tx.status === 'COMPLETED' ? 'var(--success)' : (tx.status === 'FRAUD_BLOCKED' ? 'var(--danger)' : 'orange') }}>{tx.status}</span></div>
                                </div>
                            </div>
                            <div style={{ fontWeight: '700', fontSize: '1.1rem', color: tx.type === 'received' ? 'var(--success)' : 'white' }}>
                                {tx.type === 'received' ? '+' : '-'}₦{Math.abs(tx.amount).toLocaleString('en-NG')}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Modals from existing logic */}
            <AnimatePresence>
                {activeModal === 'send' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 14, 23, 0.9)', backdropFilter: 'blur(10px)', zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
                        onClick={(e) => { if (e.target === e.currentTarget) setActiveModal(null); }}
                    >
                        <motion.div
                            variants={modalVariants} initial="hidden" animate="visible" exit="exit"
                            style={{ width: '100%', maxWidth: '480px', background: 'var(--bg-surface)', borderTopLeftRadius: '40px', borderTopRightRadius: '40px', padding: '32px 24px', borderTop: '1px solid var(--border)', position: 'relative' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Send Money</h2>
                                <button onClick={() => setActiveModal(null)} style={{ background: 'var(--bg-surface-light)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}><X size={20} /></button>
                            </div>

                            {txResult ? (
                                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                                    {txResult.success ? (
                                        <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 15 }}><CheckCircle size={80} color="var(--success)" style={{ margin: '0 auto 16px' }} /></motion.div>
                                    ) : (
                                        <motion.div initial={{ scale: 0, rotate: 180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 15 }}><X size={80} color="var(--danger)" style={{ margin: '0 auto 16px' }} /></motion.div>
                                    )}
                                    <motion.h3 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{txResult.success ? 'Transfer Successful!' : 'Transaction Blocked'}</motion.h3>
                                    <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ color: 'var(--text-muted)' }}>{txResult.message}</motion.p>
                                </div>
                            ) : (
                                <motion.form
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                                    onSubmit={handleSend}
                                >
                                    <div style={{ marginBottom: '24px' }}>
                                        <label className="input-label">Recipient Tag / Account</label>
                                        <input type="text" className="input-styled" placeholder="NIBSS / Tag / MoMo Phone" value={sendForm.account} onChange={(e) => setSendForm({ ...sendForm, account: e.target.value })} required />
                                    </div>
                                    <div style={{ marginBottom: '40px' }}>
                                        <label className="input-label">Amount (NGN)</label>
                                        <div style={{ position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: '16px', top: '16px', fontWeight: '700', color: 'var(--text-muted)' }}>₦</span>
                                            <input type="number" className="input-styled" style={{ paddingLeft: '40px', fontSize: '1.2rem', fontWeight: '600' }} placeholder="0.00" value={sendForm.amount} onChange={(e) => setSendForm({ ...sendForm, amount: e.target.value })} required min="1" />
                                        </div>
                                    </div>
                                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary" disabled={isSending}>
                                        {isSending ? (
                                            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }} />
                                        ) : 'Send Securely'}
                                    </motion.button>
                                </motion.form>
                            )}
                        </motion.div>
                    </motion.div>
                )}

                {/* Receive QR Modal */}
                {activeModal === 'receive' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 14, 23, 0.9)', backdropFilter: 'blur(10px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={(e) => { if (e.target === e.currentTarget) setActiveModal(null); }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            style={{ width: '90%', maxWidth: '360px', background: 'var(--bg-surface)', borderRadius: '32px', padding: '32px 24px', border: '1px solid var(--border)', textAlign: 'center', position: 'relative' }}
                        >
                            <button onClick={() => setActiveModal(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'var(--bg-surface-light)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}><X size={20} /></button>

                            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '8px' }}>Receive Money</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>Show this QR to the sender or agent to receive funds instantly.</p>

                            <motion.div
                                initial={{ rotateY: 180 }} animate={{ rotateY: 0 }} transition={{ duration: 0.8, type: 'spring' }}
                                style={{ width: '200px', height: '200px', background: 'white', borderRadius: '24px', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                            >
                                <QrCode size={160} color="#000" />
                            </motion.div>

                            <div style={{ background: 'var(--bg-surface-light)', padding: '16px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Account Tag</span>
                                <span style={{ fontWeight: '700', color: 'var(--accent)' }}>@ACC_838383</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* 'More' Utilities Modal */}
                {activeModal === 'more' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 14, 23, 0.95)', backdropFilter: 'blur(20px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '0' }}
                    >
                        <motion.div
                            variants={modalVariants} initial="hidden" animate="visible" exit="exit"
                            style={{ width: '100%', maxWidth: '480px', background: 'var(--bg-surface)', borderTopLeftRadius: '40px', borderTopRightRadius: '40px', display: 'flex', flexDirection: 'column', height: '85vh', borderTop: '1px solid var(--border)' }}
                        >
                            <div style={{ padding: '32px 24px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Explore UbuntuPay</h2>
                                <button onClick={() => setActiveModal(null)} style={{ background: 'var(--bg-surface-light)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer', zIndex: 10000 }}><X size={20} /></button>
                            </div>

                            <div style={{ padding: '24px', overflowY: 'auto', paddingBottom: '100px' }}>
                                <div style={{ marginBottom: '32px' }}>
                                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Payments & Transfers</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                                        {[
                                            { icon: <Send size={24} />, label: 'Send', color: 'var(--primary)' },
                                            { icon: <ArrowDownLeft size={24} />, label: 'Receive', color: 'var(--success)' },
                                            { icon: <QrCode size={24} />, label: 'QR Scan', color: 'var(--secondary)' },
                                            { icon: <Repeat2 size={24} />, label: 'Recurring', color: 'var(--accent)' }
                                        ].map((act, i) => (
                                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => alert(`Opening ${act.label}...`)} key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', zIndex: 10000 }}>
                                                <div style={{ width: '60px', height: '60px', borderRadius: '20px', background: 'var(--bg-surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: act.color }}>{act.icon}</div>
                                                <span style={{ fontSize: '0.75rem', fontWeight: '500', textAlign: 'center' }}>{act.label}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '32px' }}>
                                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Everyday Bills</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                                        {[
                                            { icon: <Smartphone size={24} color="#06b6d4" />, label: 'Airtime', bg: '#ecfeff' },
                                            { icon: <Wifi size={24} color="#d97706" />, label: 'Data', bg: '#fef3c7' },
                                            { icon: <Lightbulb size={24} color="#db2777" />, label: 'Electricity', bg: '#fce7f3' },
                                            { icon: <Tv size={24} color="#9333ea" />, label: 'Cable TV', bg: '#fae8ff' },
                                            { icon: <Droplet size={24} color="#2563eb" />, label: 'Water', bg: '#e0f2fe' },
                                            { icon: <GraduationCap size={24} color="#16a34a" />, label: 'Education', bg: '#dcfce7' },
                                            { icon: <Plane size={24} color="#ea580c" />, label: 'Travel', bg: '#ffedd5' },
                                            { icon: <Dices size={24} color="#4b5563" />, label: 'Betting', bg: '#f3f4f6' }
                                        ].map((act, i) => (
                                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => alert(`Starting ${act.label} Top-Up...`)} key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', zIndex: 10000 }}>
                                                <div style={{ width: '60px', height: '60px', borderRadius: '20px', background: 'var(--bg-surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{act.icon}</div>
                                                <span style={{ fontSize: '0.75rem', fontWeight: '500', textAlign: 'center' }}>{act.label}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Financial Services</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                                        {[
                                            { icon: <TrendingUp size={24} color="#10b981" />, label: 'Invest' },
                                            { icon: <PiggyBank size={24} color="#f59e0b" />, label: 'Savings' },
                                            { icon: <Banknote size={24} color="#ef4444" />, label: 'Loans' },
                                            { icon: <ShieldCheck size={24} color="#3b82f6" />, label: 'Insurance' }
                                        ].map((act, i) => (
                                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => alert(`Opening ${act.label} Portfolio...`)} key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', zIndex: 10000 }}>
                                                <div style={{ width: '60px', height: '60px', borderRadius: '20px', background: 'var(--bg-surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{act.icon}</div>
                                                <span style={{ fontSize: '0.75rem', fontWeight: '500', textAlign: 'center' }}>{act.label}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Scan Modal */}
                {activeModal === 'qr' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 14, 23, 0.98)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <div style={{ position: 'absolute', top: '40px', width: '100%', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <button onClick={() => setActiveModal(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '12px', borderRadius: '50%', cursor: 'pointer', backdropFilter: 'blur(10px)' }}><X size={24} /></button>
                            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: '20px', color: 'white', fontSize: '0.9rem', fontWeight: '600', backdropFilter: 'blur(10px)' }}>Scanning...</div>
                        </div>

                        <div style={{ position: 'relative', width: '280px', height: '280px' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '40px', height: '40px', borderTop: '4px solid var(--primary)', borderLeft: '4px solid var(--primary)', borderRadius: '8px 0 0 0' }}></div>
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', borderTop: '4px solid var(--primary)', borderRight: '4px solid var(--primary)', borderRadius: '0 8px 0 0' }}></div>
                            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '40px', height: '40px', borderBottom: '4px solid var(--primary)', borderLeft: '4px solid var(--primary)', borderRadius: '0 0 0 8px' }}></div>
                            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '40px', height: '40px', borderBottom: '4px solid var(--primary)', borderRight: '4px solid var(--primary)', borderRadius: '0 0 8px 0' }}></div>

                            {/* Animated scan line */}
                            <motion.div
                                animate={{ y: [0, 280, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                style={{ position: 'absolute', top: 0, left: '5%', width: '90%', height: '2px', background: 'var(--primary)', boxShadow: '0 0 20px 4px rgba(0, 112, 186, 0.8)' }}
                            />
                        </div>
                        <p style={{ marginTop: '40px', color: 'var(--text-muted)', fontSize: '1.1rem' }}>Align QR code within the frame</p>
                    </motion.div>
                )}

                {/* Virtual Cards Modal */}
                {activeModal === 'cards' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 14, 23, 0.9)', backdropFilter: 'blur(10px)', zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
                        onClick={(e) => { if (e.target === e.currentTarget) setActiveModal(null); }}
                    >
                        <motion.div
                            variants={modalVariants} initial="hidden" animate="visible" exit="exit"
                            style={{ width: '100%', maxWidth: '480px', background: 'var(--bg-surface)', borderTopLeftRadius: '40px', borderTopRightRadius: '40px', padding: '32px 24px', borderTop: '1px solid var(--border)', minHeight: '60vh' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>My Cards</h2>
                                <button onClick={() => setActiveModal(null)} style={{ background: 'var(--bg-surface-light)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}><X size={20} /></button>
                            </div>

                            <motion.div
                                initial={{ rotateX: 90, opacity: 0 }}
                                animate={{ rotateX: 0, opacity: 1 }}
                                transition={{ type: 'spring', damping: 15, delay: 0.1 }}
                                style={{ width: '100%', height: '220px', borderRadius: '24px', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', padding: '24px', position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', marginBottom: '32px' }}
                            >
                                {/* Hologram / VISA effect */}
                                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%)', zIndex: 1 }}></div>

                                <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: '800', fontStyle: 'italic' }}>VISA</div>
                                        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '600' }}>VIRTUAL</div>
                                    </div>

                                    <div>
                                        <div style={{ fontSize: '1.5rem', letterSpacing: '4px', marginBottom: '8px', fontFamily: 'monospace' }}>**** **** **** 4812</div>
                                        <div style={{ display: 'flex', gap: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '2px' }}>Valid Thru</div>
                                                <div style={{ color: 'white' }}>12/28</div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '2px' }}>CVV</div>
                                                <div style={{ color: 'white' }}>***</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <div style={{ display: 'flex', gap: '16px' }}>
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary" style={{ flex: 1, padding: '12px' }}>Freeze Card</motion.button>
                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary" style={{ flex: 1, padding: '12px' }}>Create New</motion.button>
                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            <BottomNav />
        </motion.div>
    );
}
