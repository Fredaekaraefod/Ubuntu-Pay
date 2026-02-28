import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Analytics as VercelAnalytics } from '@vercel/analytics/react'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AgentDashboard from './pages/AgentDashboard'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

export default function App() {
    return (
        <div className="app-container">
            <BrowserRouter>
                <AnimatePresence mode="wait">
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/agent" element={<AgentDashboard />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </AnimatePresence>
            </BrowserRouter>
            <VercelAnalytics />
        </div>
    )
}
