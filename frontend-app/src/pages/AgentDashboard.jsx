import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Banknote, ShieldCheck, Download, Upload, Activity, ArrowRight, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AgentDashboard() {
    const navigate = useNavigate();
    const [cashFloat, setCashFloat] = useState(500000);
    const [digitalFloat, setDigitalFloat] = useState(1250000);

    const [agents, setAgents] = useState([
        { id: 'AGT_001', name: 'Alariwo Kiosk', location: 'Lagos Island', status: 'Active', volume: 1450000 },
        { id: 'AGT_002', name: 'Mercy Stores', location: 'Ikeja', status: 'Active', volume: 850000 },
        { id: 'AGT_003', name: 'Baba Yisa Comm.', location: 'Yaba', status: 'Offline', volume: 210000 },
    ]);

    const stats = [
        { label: 'Active Agents', value: '2,451', icon: <Users size={20} color="var(--primary)" /> },
        { label: 'Today Volume', value: '₦45.2M', icon: <Activity size={20} color="var(--success)" /> },
        { label: 'Compliance Score', value: '98%', icon: <ShieldCheck size={20} color="var(--accent)" /> }
    ];

    const handleAction = (type) => {
        alert(`Initiating simulated Agent ${type} sequence...`);
        if (type === 'Cash-In') {
            setDigitalFloat(prev => prev - 50000);
            setCashFloat(prev => prev + 50000);
        } else {
            setDigitalFloat(prev => prev + 50000);
            setCashFloat(prev => prev - 50000);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Agent Hub</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Network Operations Command</p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="btn-secondary" style={{ width: 'auto', padding: '8px 16px', borderRadius: '12px' }}>
                    Back app
                </button>
            </div>

            {/* Network Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '32px' }}>
                {stats.map((stat, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ background: 'var(--bg-surface-light)', width: '36px', height: '36px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {stat.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>{stat.value}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Float Management */}
            <div className="glass-panel" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px', background: 'linear-gradient(135deg, rgba(30,38,56,0.8), rgba(15,23,42,0.8))' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Banknote size={20} color="var(--success)" /> Float Management
                </h2>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                    <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Digital Float</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>₦{(digitalFloat).toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Physical Cash Pool</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--success)' }}>₦{(cashFloat).toLocaleString()}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                    <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={() => handleAction('Cash-In')}
                        style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                    >
                        <Download size={20} /> Cash In
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={() => handleAction('Cash-Out')}
                        style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'var(--bg-surface-light)', color: 'white', border: '1px solid var(--success)', fontWeight: '600', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                    >
                        <Upload size={20} color="var(--success)" /> Cash Out
                    </motion.button>
                </div>
            </div>

            {/* Live Agents List */}
            <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px' }}>Live Nodes</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {agents.map((agent) => (
                    <div key={agent.id} className="glass-panel" style={{ padding: '16px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <UserCheck size={20} color="white" />
                            </div>
                            <div>
                                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{agent.name}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{agent.location} • {agent.id}</div>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>₦{(agent.volume).toLocaleString()}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end', fontSize: '0.7rem' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: agent.status === 'Active' ? 'var(--success)' : 'var(--danger)' }}></div>
                                {agent.status}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </motion.div>
    );
}
