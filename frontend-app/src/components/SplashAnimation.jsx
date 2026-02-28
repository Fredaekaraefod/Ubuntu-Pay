import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const currencies = ['₦', '$', '£', '€', '₵', 'R'];

// Coordinates to form a 'U' shape, centered at (0,0)
const uPoints = [
    { x: -60, y: -90 },
    { x: -60, y: -45 },
    { x: -60, y: 0 },
    { x: -60, y: 45 },
    { x: -40, y: 80 },
    { x: 0, y: 95 },
    { x: 40, y: 80 },
    { x: 60, y: 45 },
    { x: 60, y: 0 },
    { x: 60, y: -45 },
    { x: 60, y: -90 },
    // Fill in a few more points for density
    { x: -60, y: -67 },
    { x: -60, y: -22 },
    { x: -60, y: 22 },
    { x: 60, y: -67 },
    { x: 60, y: -22 },
    { x: 60, y: 22 },
];

export default function SplashAnimation({ onComplete }) {
    const [phase, setPhase] = useState('fly-in'); // fly-in -> show-logo -> fade-out

    useEffect(() => {
        // Timeline for the animation
        const timer1 = setTimeout(() => setPhase('show-logo'), 2800); // 2s fly + 0.8s hold
        const timer2 = setTimeout(() => setPhase('fade-out'), 4500); // logo shows for 1.7s
        const timer3 = setTimeout(() => onComplete(), 5300); // Let fade out finish

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {phase !== 'fade-out' && (
                <motion.div
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'var(--background, #0a0a0a)',
                        zIndex: 9999,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        overflow: 'hidden'
                    }}
                >
                    {/* The U shape of symbols */}
                    <AnimatePresence>
                        {phase === 'fly-in' && (
                            <motion.div
                                exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                                transition={{ duration: 0.5 }}
                                style={{ position: 'relative', width: 0, height: 0 }}
                            >
                                {uPoints.map((point, i) => {
                                    // Start from far outside the screen
                                    const angle = Math.random() * Math.PI * 2;
                                    const distance = Math.max(window.innerWidth, window.innerHeight);
                                    const startX = Math.cos(angle) * distance;
                                    const startY = Math.sin(angle) * distance;
                                    const symbol = currencies[i % currencies.length];

                                    return (
                                        <motion.div
                                            key={i}
                                            initial={{ x: startX, y: startY, opacity: 0, rotate: (Math.random() - 0.5) * 720, scale: 2 }}
                                            animate={{ x: point.x, y: point.y, opacity: 1, rotate: 0, scale: 1 }}
                                            transition={{
                                                delay: Math.random() * 0.8,
                                                duration: 1.5,
                                                type: 'spring',
                                                stiffness: 60,
                                                damping: 12
                                            }}
                                            style={{
                                                position: 'absolute',
                                                fontSize: '2.5rem',
                                                fontWeight: '800',
                                                color: 'var(--primary, #6200ea)',
                                                transform: 'translate(-50%, -50%)',
                                                lineHeight: 1,
                                                textShadow: '0 0 20px var(--primary-glow, rgba(98, 0, 234, 0.6))',
                                                left: 0,
                                                top: 0,
                                                marginLeft: '-1.25rem', // Center alignment adjustment based on font size roughly
                                                marginTop: '-1.25rem',
                                            }}
                                        >
                                            {symbol}
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* The Logo */}
                    <AnimatePresence>
                        {phase === 'show-logo' && (
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0, filter: 'blur(10px)' }}
                                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, scale: 1.1 }}
                                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                                style={{
                                    position: 'absolute',
                                    boxShadow: '0 10px 40px var(--primary-glow, rgba(98, 0, 234, 0.6))',
                                    borderRadius: '32px',
                                    display: 'flex',
                                    background: 'var(--card-bg)'
                                }}
                            >
                                <img src="/logo.svg" alt="UbuntuPay Logo" style={{ width: '120px', height: '120px', borderRadius: '32px' }} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
