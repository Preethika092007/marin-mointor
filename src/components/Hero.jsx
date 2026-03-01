import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full max-w-5xl mx-auto flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="glass-card w-full p-8 md:p-14 lg:p-20 relative overflow-hidden"
            >
                {/* Subtle radial gradient background behind text for readability */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-glow/5 via-transparent to-marine-900/50 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-glow/10 border border-cyan-glow/30 text-cyan-glow text-sm font-medium mb-2"
                    >
                        <ShieldCheck className="w-4 h-4" />
                        <span>AI Marine Intelligence Systems Active</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
                    >
                        Empowering Fisheries with <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-glow to-blue-400 glow-text drop-shadow-md">
                            AI & Real-time Safety
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed"
                    >
                        AI-powered fish identification, intelligent geofencing, weather monitoring, and emergency response
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                        className="pt-6"
                    >
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="group relative px-8 py-4 bg-orange-koi hover:bg-orange-koiglow text-white rounded-xl font-semibold text-lg transition-all transform hover:scale-105 active:scale-95 glow-button overflow-hidden flex items-center justify-center gap-3"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Launch Dashboard
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                        </button>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
