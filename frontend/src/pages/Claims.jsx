import React, { useEffect, useState } from 'react';
import { useDataStore } from '../store/dataStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ExternalLink, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const Claims = () => {
    const { claims, fetchClaims, submitClaim } = useDataStore();
    const [location, setLocation] = useState('Fetching extracted metadata...');
    const [desc, setDesc] = useState('');

    useEffect(() => {
        fetchClaims();
        // Mock geolocation & IoT context
        setTimeout(() => {
            setLocation('Lat: 37.7749, Long: -122.4194 (San Francisco, CA) [Sensor: Validated]');
        }, 1200);
    }, [fetchClaims]);

    const handleClaim = async (e) => {
        e.preventDefault();
        if(!desc) return toast.error('Additional context is required.');
        await submitClaim({ location, description: desc });
        setDesc('');
        toast.success('Insurance claim filed and automated records appended.');
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Post-Emergency Claims</h1>
                <p className="text-gray-500 mt-1">File insurance claims heavily automated using validated system event logs.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 shadow-sm border border-gray-100 p-8">
                    <h3 className="text-xl font-bold mb-6 text-gray-900 border-b border-gray-100 pb-4">Initiate Verified Claim</h3>
                    <form onSubmit={handleClaim} className="space-y-5">
                        <Input label="IoT Validated Location Context" value={location} disabled className="bg-gray-50 text-gray-600 font-mono text-sm shadow-inner" />
                        <Input label="Verified Threat Timestamp" value={new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })} disabled className="bg-gray-50 text-gray-600 font-mono text-sm shadow-inner" />
                        <div className="w-full">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Supplement Explanations (Optional)</label>
                            <textarea 
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none resize-none transition-shadow"
                                rows="5"
                                placeholder="Describe any supplementary damages, physical injuries, or specific requests..."
                                value={desc} onChange={e => setDesc(e.target.value)}
                            ></textarea>
                        </div>
                        <Button type="submit" className="w-full py-4 text-base font-semibold">Submit Verified Claim Packet</Button>
                    </form>
                </Card>

                <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center mb-6">
                        Claim Ledger
                    </h3>
                    {claims.length === 0 ? (
                        <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
                            <p className="text-gray-500 text-sm">No claims submitted.</p>
                        </div>
                    ) : (
                        claims.map(claim => (
                            <Card key={claim._id} className="p-5 shadow-sm hover:shadow-md transition-shadow cursor-default border border-gray-100">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold leading-none bg-blue-50 text-blue-700 uppercase tracking-wider">
                                        {claim.status}
                                    </span>
                                    <ExternalLink size={16} className="text-gray-300 hover:text-gray-500 transition-colors" />
                                </div>
                                <p className="text-xs font-mono text-gray-400 mb-2">{new Date(claim.timeOfIncident).toLocaleDateString()}</p>
                                <p className="text-sm font-medium text-gray-800 line-clamp-3 leading-relaxed">{claim.description}</p>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
