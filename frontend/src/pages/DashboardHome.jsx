import React, { useEffect, useState } from 'react';
import { useDataStore } from '../store/dataStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { AIPanel } from '../components/AIPanel';
import { Wallet, Users, ArrowRight, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export const DashboardHome = () => {
    const { wallet, contacts, fetchWallet, fetchContacts, addFunds, addContact } = useDataStore();
    const [isAddFundOpen, setAddFundOpen] = useState(false);
    const [isAddContactOpen, setAddContactOpen] = useState(false);
    
    const [amount, setAmount] = useState('');
    const [walletType, setWalletType] = useState('standard');
    
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [relation, setRelation] = useState('');

    useEffect(() => {
        fetchWallet();
        fetchContacts();
    }, [fetchWallet, fetchContacts]);

    const handleAddFund = async () => {
        if(!amount) return;
        await addFunds(Number(amount), walletType);
        setAddFundOpen(false);
        setAmount('');
        toast.success(`Successfully added $${amount} to ${walletType} wallet`);
    };

    const handleAddContact = async () => {
        if(!name || !phone) return;
        await addContact({ name, phone, relation });
        setAddContactOpen(false);
        setName(''); setPhone(''); setRelation('');
        toast.success('Contact added successfully');
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Overview</h1>
                <p className="text-gray-500 font-medium mt-1">Manage your funds, emergency contacts, and live threat algorithms.</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                
                {/* Left Side: Wallets & Contacts */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Card className="bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0 shadow-lg relative overflow-hidden">
                            <div className="relative z-10 flex justify-between items-start mb-8">
                                <div>
                                    <p className="text-primary-100 font-medium text-sm tracking-wide">Standard Wallet</p>
                                    <h2 className="text-4xl font-extrabold mt-2 tracking-tight">${wallet?.standardWallet?.toFixed(2) || '0.00'}</h2>
                                </div>
                                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                                    <Wallet className="text-white" size={28} />
                                </div>
                            </div>
                            <Button variant="secondary" onClick={() => { setWalletType('standard'); setAddFundOpen(true); }} className="w-full relative z-10 font-bold hover:shadow-lg transition-shadow">
                                Add Standard Funds
                            </Button>
                            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                        </Card>

                        <Card className="bg-gradient-to-br from-red-500 to-red-700 text-white border-0 shadow-lg relative overflow-hidden">
                            <div className="relative z-10 flex justify-between items-start mb-8">
                                <div>
                                    <p className="text-red-100 font-medium text-sm tracking-wide">Emergency Vault</p>
                                    <h2 className="text-4xl font-extrabold mt-2 tracking-tight">${wallet?.emergencyWallet?.toFixed(2) || '0.00'}</h2>
                                </div>
                                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                                    <ShieldAlert className="text-white" size={28} />
                                </div>
                            </div>
                            <Button onClick={() => { setWalletType('emergency'); setAddFundOpen(true); }} className="w-full bg-white text-red-600 hover:bg-red-50 font-bold relative z-10 hover:shadow-lg transition-shadow">
                                Secure Emergency Funds
                            </Button>
                            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                        </Card>
                    </div>

                    <Card className="shadow-sm border-gray-100 flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                                    <Users className="text-gray-600" size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 leading-tight">Emergency Contacts</h3>
                            </div>
                            <Button variant="outline" onClick={() => setAddContactOpen(true)} className="text-xs font-bold uppercase tracking-wide">Add New</Button>
                        </div>
                        {contacts.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 bg-gray-50/50 rounded-2xl border border-gray-100 border-dashed">
                                <Users size={40} className="mx-auto text-gray-300 mb-3" />
                                <p className="font-medium text-gray-600">No contacts assigned.</p>
                                <p className="text-sm mt-1 text-gray-400">These contacts are instantly notified upon trigger.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {contacts.map(c => (
                                    <div key={c._id} className="flex justify-between items-center p-4 bg-gray-50 border border-gray-100 rounded-xl hover:shadow-sm transition-all group">
                                        <div>
                                            <p className="font-bold text-gray-900">{c.name}</p>
                                            <p className="text-xs text-gray-500 mt-1 font-medium">{c.phone} • <span className="text-primary-600">{c.relation}</span></p>
                                        </div>
                                        <ArrowRight className="text-gray-300 group-hover:text-primary-500 transition-colors" size={18} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>

                {/* Right Side: AI Context Engine */}
                <div className="xl:col-span-1 h-full min-h-[400px]">
                    <AIPanel />
                </div>
            </div>

            <Modal isOpen={isAddFundOpen} onClose={() => setAddFundOpen(false)} title={`Deposit to ${walletType === 'standard' ? 'Standard' : 'Emergency'} Wallet`}>
                <Input label="Amount ($)" type="number" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)} />
                <Button className="w-full mt-4 py-3 font-bold text-lg shadow-sm" onClick={handleAddFund}>Confirm Deposit</Button>
            </Modal>

            <Modal isOpen={isAddContactOpen} onClose={() => setAddContactOpen(false)} title="Register Trusted Contact">
                <Input label="Full Name" placeholder="Jane Doe" value={name} onChange={e => setName(e.target.value)} />
                <Input label="Phone Number" placeholder="+1 (555) 000-0000" value={phone} onChange={e => setPhone(e.target.value)} />
                <Input label="Relation" placeholder="e.g. Spouse, Parent, Doctor" value={relation} onChange={e => setRelation(e.target.value)} />
                <Button className="w-full mt-4 py-3 font-bold text-lg shadow-sm" onClick={handleAddContact}>Save Contact Profile</Button>
            </Modal>
        </div>
    );
};
