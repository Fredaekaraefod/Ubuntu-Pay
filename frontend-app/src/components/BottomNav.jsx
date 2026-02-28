import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, PieChart, CreditCard, Settings } from 'lucide-react';

export default function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: <Home size={24} />, label: 'Home' },
        { path: '/analytics', icon: <PieChart size={24} />, label: 'Analytics' },
        // Mock cards as a path to trigger modal on dashboard, or direct page later. Let's make it a button for now.
        { path: '#cards', icon: <CreditCard size={24} />, label: 'Cards' },
        { path: '/settings', icon: <Settings size={24} />, label: 'Settings' }
    ];

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'rgba(20, 26, 39, 0.9)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            padding: '16px 24px',
            paddingBottom: 'calc(16px + env(safe-area-inset-bottom))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 50,
            boxShadow: '0 -10px 40px rgba(0,0,0,0.5)'
        }}>
            {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                    <button
                        key={i}
                        onClick={() => {
                            if (item.path.startsWith('/')) navigate(item.path);
                        }}
                        style={{
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '6px',
                            color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                            cursor: 'pointer',
                            transition: 'color 0.2s',
                            position: 'relative'
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '-16px',
                            width: '100%',
                            height: '2px',
                            background: isActive ? 'var(--primary)' : 'transparent',
                            borderRadius: '0 0 4px 4px',
                            transition: 'background 0.3s'
                        }} />
                        {item.icon}
                        <span style={{ fontSize: '0.7rem', fontWeight: isActive ? '700' : '500' }}>{item.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
