import React from 'react';
import { Menu, X, Home, Navigation, AlertTriangle, CloudRain, LifeBuoy, Settings, Fish } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Layout = ({ children, sidebarOpen, toggleSidebar }) => {
    const navItems = [
        { name: 'Dashboard', icon: <Home className="w-5 h-5" />, path: '/dashboard' },
        { name: 'Fish Analytics', icon: <Fish className="w-5 h-5" />, path: '#' },
        { name: 'Border Alerts', icon: <AlertTriangle className="w-5 h-5" />, path: '#' },
        { name: 'Weather', icon: <CloudRain className="w-5 h-5" />, path: '#' },
        { name: 'SOS', icon: <LifeBuoy className="w-5 h-5" />, path: '#' },
        { name: 'Admin', icon: <Settings className="w-5 h-5" />, path: '#' },
    ];

    return (
        <div className="min-h-screen flex flex-col relative w-full overflow-hidden">
            {/* Background Particles */}
            <div className="koi-tank">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className={`koi koi-${i + 1}`} />
                ))}
            </div>

            {/* Header */}
            <header className="fixed top-0 left-0 right-0 h-20 bg-marine-900/40 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 lg:px-12 z-40">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-glow/20 flex items-center justify-center border border-cyan-glow/50 shadow-[0_0_15px_rgba(0,191,255,0.3)]">
                        <Fish className="w-6 h-6 text-cyan-glow" />
                    </div>
                    <h1 className="text-xl font-bold tracking-wide text-white glow-text">
                        Marine Monitor
                    </h1>
                </Link>

                <button
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white z-50 lg:hidden"
                >
                    {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navItems.slice(0, 4).map((item, idx) => (
                        <Link key={idx} to={item.path} className="font-medium text-white/70 hover:text-cyan-glow transition-colors cursor-pointer">
                            {item.name}
                        </Link>
                    ))}
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white z-50" onClick={toggleSidebar}>
                        <Menu className="w-6 h-6" />
                    </button>
                </nav>
            </header>

            {/* Sidebar Overlay for Mobile */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleSidebar}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Navigation */}
            <AnimatePresence>
                {(sidebarOpen) && (
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                        className="fixed top-0 right-0 bottom-0 w-72 bg-marine-800/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 flex flex-col pt-24 pb-6 px-4"
                    >
                        <button
                            onClick={toggleSidebar}
                            className="absolute top-6 right-6 p-2 rounded-lg hover:bg-white/10 transition-colors text-white lg:hidden"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex-1 flex flex-col gap-2">
                            {navItems.map((item, idx) => (
                                <Link
                                    key={idx}
                                    to={item.path}
                                    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${idx === 0
                                            ? 'bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20'
                                            : 'text-white/70 hover:text-white hover:bg-white/5'
                                        }`}
                                    onClick={() => {
                                        toggleSidebar();
                                    }}
                                >
                                    {item.icon}
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            ))}
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="flex-1 w-full flex items-center justify-center relative z-10 pt-20 px-4 mt-8 sm:mt-0">
                {children}
            </main>
        </div>
    );
};

export default Layout;
