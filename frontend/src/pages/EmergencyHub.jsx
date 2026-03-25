import React, { useState, useEffect } from 'react';
import { useDataStore } from '../store/dataStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { ShieldAlert, AlertTriangle, Fingerprint, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

export const EmergencyHub = () => {
    const { wallet, triggerEmergency, fetchWallet } = useDataStore();
    const [status, setStatus] = useState('idle'); 
    const [timeLeft, setTimeLeft] = useState(5);
    const [otp, setOtp] = useState('');

    useEffect(() => {
        fetchWallet();
    }, [fetchWallet]);

    useEffect(() => {
        let timer;
        if (status === 'countdown' && timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        } else if (status === 'countdown' && timeLeft === 0) {
            setStatus('otp');
        }
        return () => clearTimeout(timer);
    }, [status, timeLeft]);

    const handleTrigger = () => {
        if (wallet?.emergencyWallet <= 0) {
            toast.error('Emergency vault is empty. Please secure funds first.');
            return;
        }
        setStatus('countdown');
        setTimeLeft(5);
    };

    const cancelTrigger = () => {
        setStatus('idle');
        toast('Emergency trigger aborted.', { icon: 'ℹ️' });
    };

    const verifyOtp = async () => {
        if (otp === '1234') {
            try {
                await triggerEmergency();
                setStatus('success');
                await fetchWallet();
            } catch (err) {
                toast.error('Failed to dispatch workflows.');
            }
        } else {
            toast.error('Invalid Credentials. Please try again.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
            <AnimatePresence mode="wait">
                {status === 'idle' && (
                    <motion.div key="idle" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full">
                        <Card className="text-center py-16 px-6 border-red-100 bg-red-50/50 relative overflow-hidden">
                            <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner relative z-10">
                                <ShieldAlert size={48} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight relative z-10">Emergency Hub Trigger</h2>
                            <p className="text-lg text-gray-700 max-w-lg mx-auto mb-10 leading-relaxed relative z-10">
                                Pressing this button will dispatch your emergency vault to predefined hospital/rescue contacts and initiate AI alerts. To be used only in severe emergencies.
                            </p>
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleTrigger}
                                className="bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-5 px-16 rounded-full shadow-2xl shadow-red-600/40 transition-all flex items-center mx-auto space-x-3 relative z-10 border-4 border-white"
                            >
                                <AlertTriangle size={24} />
                                <span>TRIGGER ASSISTANCE</span>
                            </motion.button>
                        </Card>
                    </motion.div>
                )}

                {status === 'countdown' && (
                    <motion.div key="countdown" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full text-center py-12">
                        <div className="relative inline-flex items-center justify-center mb-8">
                            <motion.svg className="w-56 h-56 transform -rotate-90">
                                <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                                <motion.circle 
                                    cx="112" cy="112" r="100" 
                                    stroke="currentColor" 
                                    strokeWidth="8" 
                                    fill="transparent" 
                                    strokeDasharray={100 * 2 * Math.PI}
                                    initial={{ strokeDashoffset: 100 * 2 * Math.PI }}
                                    animate={{ strokeDashoffset: (100 * 2 * Math.PI) * (1 - timeLeft/5) }}
                                    transition={{ duration: 1, ease: "linear" }}
                                    className="text-red-500 dropdown" 
                                />
                            </motion.svg>
                            <span className="absolute text-6xl font-bold text-red-600">{timeLeft}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Initiating Workflows...</h2>
                        <p className="text-gray-500 max-w-sm mx-auto mb-10 text-lg">You have {timeLeft} seconds to abort before funds are locked and dispatched.</p>
                        <Button variant="outline" onClick={cancelTrigger} className="px-10 py-4 text-lg font-semibold text-gray-700 hover:text-gray-900 border-gray-300">Abort Trigger</Button>
                    </motion.div>
                )}
            </AnimatePresence>

            <Modal isOpen={status === 'otp'} onClose={() => {}} title="Final Authorization Required">
                <div className="text-center py-6 px-4">
                    <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                        <Fingerprint size={40} />
                    </div>
                    <p className="text-gray-600 mb-8 text-lg">Enter secure biometric pin or OTP to authenticate workflow dispatch.</p>
                    <input 
                        type="password" 
                        placeholder="Mock OTP (Enter 1234)" 
                        className="text-center w-full text-3xl font-bold tracking-widest px-4 py-4 border-2 border-gray-200 flex-1 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 mb-6 outline-none transition-all"
                        value={otp} onChange={(e) => setOtp(e.target.value)}
                        autoFocus
                    />
                    <Button onClick={verifyOtp} className="w-full py-4 text-lg font-semibold shadow-lg shadow-primary-500/30">Verify & Proceed</Button>
                    <div className="mt-6">
                        <button onClick={cancelTrigger} className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">Cancel & Return</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={status === 'success'} onClose={() => setStatus('idle')} title="Emergency Workflows Dispatched">
                <div className="text-center py-8 px-4">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                        <CheckCircle size={56} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Dispatch Successful</h3>
                    <p className="text-gray-600 text-lg">Your emergency vault funds have been securely transferred and critical contacts have been instantly notified.</p>
                    <Button onClick={() => setStatus('idle')} className="mt-8 bg-green-500 hover:bg-green-600 w-full py-4 font-semibold text-lg shadow-lg shadow-green-500/30">Return to Dashboard</Button>
                </div>
            </Modal>
        </div>
    );
};
