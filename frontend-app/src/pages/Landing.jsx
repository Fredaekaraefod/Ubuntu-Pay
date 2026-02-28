import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Globe, ArrowRight } from 'lucide-react';
import SplashAnimation from '../components/SplashAnimation';

export default function Landing() {
    const navigate = useNavigate();
    const [showSplash, setShowSplash] = useState(true);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    if (showSplash) {
        return <SplashAnimation onComplete={() => setShowSplash(false)} />;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{ marginBottom: '40px', boxShadow: '0 10px 40px var(--primary-glow)', borderRadius: '32px' }}
            >
                <img src="/logo.svg" alt="UbuntuPay Logo" style={{ width: '96px', height: '96px', borderRadius: '32px' }} />
            </motion.div>

            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '16px', letterSpacing: '-1px' }}
            >
                The Future of <br /><span className="text-gradient">African Finance</span>
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '48px', maxWidth: '300px' }}
            >
                Send money instantly across borders with the security of Visa and the ease of local agents.
            </motion.p>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%', marginBottom: '48px' }}
            >
                <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '20px', borderRadius: '24px', textAlign: 'left' }}>
                    <ShieldCheck color="var(--success)" size={28} style={{ marginBottom: '12px' }} />
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>Bank-Grade</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Secure & insured deposits.</p>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '20px', borderRadius: '24px', textAlign: 'left' }}>
                    <Globe color="var(--paystack-cyan)" size={28} style={{ marginBottom: '12px' }} />
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>Border-less</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>NIBSS, MoMo & PAPSS.</p>
                </motion.div>
            </motion.div>

            <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => navigate('/login')}
                className="btn-primary"
            >
                Get Started <ArrowRight size={20} />
            </motion.button>
        </motion.div>
    );
}
