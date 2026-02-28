import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowLeft, Fingerprint } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Mock network request
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}
        >
            <div style={{ marginTop: '24px', marginBottom: '48px' }}>
                <button
                    onClick={() => navigate('/')}
                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <ArrowLeft size={24} /> <span style={{ fontWeight: '500' }}>Back</span>
                </button>
            </div>

            <div style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>Welcome back.</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>Enter your details to access your <span className="text-gradient">UbuntuPay</span> vault.</p>
            </div>

            <form onSubmit={handleLogin} style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                    <label className="input-label">Email Address / Phone</label>
                    <div style={{ position: 'relative' }}>
                        <Mail size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                        <input type="text" className="input-styled" style={{ paddingLeft: '48px' }} placeholder="hello@ubuntupay.africa" required defaultValue="freda@ubuntupay.africa" />
                    </div>
                </div>

                <div>
                    <label className="input-label">Secure PIN</label>
                    <div style={{ position: 'relative' }}>
                        <Lock size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '16px' }} />
                        <input type="password" className="input-styled" style={{ paddingLeft: '48px', letterSpacing: '4px' }} placeholder="••••" required defaultValue="1234" />
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: '500', cursor: 'pointer' }}>Forgot PIN?</span>
                </div>

                <div style={{ marginTop: 'auto', paddingBottom: '24px', display: 'flex', gap: '16px' }}>
                    <button
                        type="button"
                        className="btn-secondary"
                        style={{ width: '60px', borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid var(--accent)' }}
                    >
                        <Fingerprint size={28} color="var(--accent)" />
                    </button>

                    <button type="submit" className="btn-primary" style={{ flexGrow: 1 }} disabled={loading}>
                        {loading ? 'Authenticating...' : 'Secure Login'}
                    </button>
                </div>
            </form>
        </motion.div>
    );
}
