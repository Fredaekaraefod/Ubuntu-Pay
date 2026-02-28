import React from 'react';
import { motion } from 'framer-motion';
import { User, Shield, CreditCard, Bell, ChevronRight, LogOut, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function Settings() {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { x: -20, opacity: 0 },
        show: { x: 0, opacity: 1 }
    };

    const OptionRow = ({ icon, title, subtitle, color, isDestructive }) => (
        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--bg-surface)', borderRadius: '16px', marginBottom: '12px', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: `rgba(${color}, 0.1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: `rgb(${color})` }}>
                    {icon}
                </div>
                <div>
                    <div style={{ fontWeight: '600', color: isDestructive ? 'var(--danger)' : 'white' }}>{title}</div>
                    {subtitle && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{subtitle}</div>}
                </div>
            </div>
            <ChevronRight size={20} color={isDestructive ? 'transparent' : 'var(--text-muted)'} />
        </motion.div>
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: '90px' }}
        >
            <div style={{ padding: '32px 24px 24px' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Settings</h1>
            </div>

            <motion.div variants={containerVariants} initial="hidden" animate="show" style={{ padding: '0 24px' }}>

                {/* Profile Card */}
                <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={32} color="white" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Freda E.</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>freda@ubuntupay.africa</p>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '4px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '600', display: 'inline-block', marginTop: '8px' }}>
                            KYC Tier 3 Verified
                        </div>
                    </div>
                </motion.div>

                <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '16px', marginLeft: '8px' }}>Security & Bank</h3>
                <OptionRow icon={<Shield size={20} />} title="Change PIN" subtitle="Last changed 3 months ago" color="59, 130, 246" />
                <OptionRow icon={<CreditCard size={20} />} title="Linked Accounts" subtitle="GTBank, Kuda linked" color="139, 92, 246" />
                <OptionRow icon={<Bell size={20} />} title="Push Notifications" subtitle="Alerts & Promos" color="245, 158, 11" />
                <OptionRow icon={<FileText size={20} />} title="Limits & Policies" color="16, 185, 129" />

                <div style={{ marginTop: '24px' }} onClick={() => navigate('/')}>
                    <OptionRow icon={<LogOut size={20} />} title="Sign Out" color="239, 68, 68" isDestructive={true} />
                </div>

            </motion.div>

            <BottomNav />
        </motion.div>
    );
}
