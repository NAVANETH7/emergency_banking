import React, { useEffect } from 'react';
import { useDataStore } from '../store/dataStore';
import { Card } from '../components/ui/Card';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export const Transactions = () => {
    const { transactions, fetchTransactions } = useDataStore();

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Transaction History</h1>
                <p className="text-gray-500 mt-1">Review your recent transfers and automated emergency dispatches.</p>
            </div>
            
            <Card className="p-0 overflow-hidden shadow-sm border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Transaction</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Recipient</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {transactions.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-16 text-center text-gray-500 text-lg">No transactions found.</td>
                                </tr>
                            ) : transactions.map(tx => (
                                <tr key={tx._id} className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <div className="flex items-center space-x-4">
                                            <div className={`p-3 rounded-xl ${tx.type === 'emergency' ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-600'}`}>
                                                {tx.direction === 'debit' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900 capitalize">{tx.type} Transfer</p>
                                                <p className="text-sm text-gray-500 capitalize">{tx.direction}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap text-gray-700 font-medium">{tx.recipient}</td>
                                    <td className="px-6 py-5 whitespace-nowrap text-gray-500">
                                        {new Date(tx.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <span className={`px-3 py-1.5 text-xs font-semibold rounded-full ${
                                            tx.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td className={`px-6 py-5 whitespace-nowrap text-right font-bold text-base ${tx.direction === 'debit' ? 'text-gray-900' : 'text-green-600'}`}>
                                        {tx.direction === 'debit' ? '-' : '+'}${tx.amount.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
