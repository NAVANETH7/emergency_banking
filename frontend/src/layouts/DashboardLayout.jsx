import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LayoutDashboard, Wallet, ShieldAlert, FileText, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DashboardLayout = () => {
    const { user } = useAuthStore();
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Emergency Hub', path: '/emergency', icon: <ShieldAlert size={20} className={location.pathname === '/emergency' ? 'text-red-500' : ''} /> },
        { name: 'Transactions', path: '/transactions', icon: <History size={20} /> },
        { name: 'Claims', path: '/claims', icon: <FileText size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-background text-gray-900">
            <div className="w-64 bg-white border-r border-gray-100 flex flex-col hidden md:flex">
                <div className="h-16 flex items-center px-6 border-b border-gray-100">
                    <ShieldAlert className="text-primary-600 mr-2" size={24} />
                    <span className="font-bold text-xl tracking-tight">EmergeFi</span>
                </div>
                <div className="flex-1 py-6 px-4 space-y-2">
                    {navLinks.map(link => (
                        <Link key={link.name} to={link.path}>
                            <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === link.path ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                                {link.icon}
                                <span>{link.name}</span>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center justify-between px-4 py-3 rounded-lg cursor-default text-gray-900">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <span className="text-sm font-medium truncate max-w-[100px]">{user?.name}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 md:hidden">
                    <ShieldAlert className="text-primary-600 mr-2" size={24} />
                    <span className="font-bold text-lg">EmergeFi</span>
                </header>
                <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-background relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="h-full"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};
