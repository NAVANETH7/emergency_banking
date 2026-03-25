import React, { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Activity, ShieldAlert, Cpu, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AIPanel = () => {
    const [analyzing, setAnalyzing] = useState(true);
    const [riskScore, setRiskScore] = useState(0);

    useEffect(() => {
        // Simulate AI analysis delay fetching local metrics
        const timer = setTimeout(() => {
            setAnalyzing(false);
            setRiskScore(14); // Low risk base score calculated
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const status = riskScore < 30 ? { label: 'LOW RISK', color: 'text-green-600', bg: 'bg-green-100' } :
                   riskScore < 70 ? { label: 'ELEVATED', color: 'text-yellow-600', bg: 'bg-yellow-100' } :
                                    { label: 'CRITICAL', color: 'text-red-600', bg: 'bg-red-100' };

    return (
        <Card className="h-full border border-gray-100 shadow-sm relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-primary-50 rounded-xl">
                        <Cpu className="text-primary-600" size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">AI Threat Engine</h3>
                </div>
                {analyzing ? (
                    <span className="flex items-center text-[10px] font-bold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full animate-pulse tracking-wide uppercase">
                        <Activity size={12} className="mr-1.5" /> Scanning
                    </span>
                ) : (
                    <motion.span initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`flex items-center text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wide uppercase ${status.bg} ${status.color}`}>
                        {status.label}
                    </motion.span>
                )}
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                    {analyzing ? (
                        <motion.div key="scanning" exit={{ opacity: 0, scale: 0.95 }} className="py-8 flex flex-col items-center justify-center space-y-6">
                            <div className="w-24 h-24 relative flex items-center justify-center">
                                <motion.div 
                                    className="absolute inset-0 border-[4px] border-gray-50 rounded-full"
                                />
                                <motion.div 
                                    className="absolute inset-0 border-[4px] border-primary-500 rounded-full border-t-transparent border-l-transparent"
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                                />
                                <ShieldAlert className="text-gray-200" size={32} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 tracking-wider uppercase">Evaluating location vectors...</p>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="results"
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className="flex flex-col items-center py-4 space-y-8"
                        >
                            <div className="relative flex items-center justify-center">
                                <svg className="w-40 h-40 transform -rotate-90">
                                    <circle cx="80" cy="80" r="68" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-50" />
                                    <motion.circle 
                                        cx="80" cy="80" r="68" 
                                        stroke="currentColor" 
                                        strokeWidth="12" 
                                        fill="transparent" 
                                        strokeDasharray={427.25}
                                        initial={{ strokeDashoffset: 427.25 }}
                                        animate={{ strokeDashoffset: 427.25 - (427.25 * riskScore) / 100 }}
                                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                        strokeLinecap="round"
                                        className={riskScore < 30 ? 'text-green-500' : riskScore < 70 ? 'text-yellow-500' : 'text-red-500'} 
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                                    <span className={`text-5xl font-black tracking-tighter ${status.color}`}>{riskScore}</span>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">/ 100</span>
                                </div>
                            </div>

                            <div className="w-full space-y-3.5 px-2">
                                <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                                    <span className="text-gray-500 font-medium tracking-tight">Geo-Spatial Status</span>
                                    <span className="font-bold text-green-600 flex items-center line-clamp-1 text-right">Clear Region</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                                    <span className="text-gray-500 font-medium tracking-tight">NOAA Global Weather</span>
                                    <span className="font-bold text-green-600">Stable</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-medium tracking-tight">Threat Vectors API</span>
                                    <span className="font-bold text-gray-400">0 Active Alerts</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            <div className="mt-6 pt-5 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                <span>Updated: LIVE</span>
                <span>Sources: AWS IoT Core</span>
            </div>
        </Card>
    );
};
