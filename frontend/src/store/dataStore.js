import { create } from 'zustand';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers['x-auth-token'] = token;
    return config;
});

export const useDataStore = create((set) => ({
    wallet: { standardWallet: 0, emergencyWallet: 0 },
    contacts: [],
    transactions: [],
    claims: [],
    loading: false,

    fetchWallet: async () => {
        const res = await api.get('/wallet');
        set({ wallet: res.data });
    },
    addFunds: async (amount, walletType) => {
        const res = await api.post('/wallet/add', { amount, walletType });
        set({ wallet: res.data });
    },
    fetchContacts: async () => {
        const res = await api.get('/users/contacts');
        set({ contacts: res.data });
    },
    addContact: async (contact) => {
        await api.post('/users/contacts', contact);
        const res = await api.get('/users/contacts');
        set({ contacts: res.data });
    },
    fetchTransactions: async () => {
        const res = await api.get('/wallet/transactions');
        set({ transactions: res.data });
    },
    triggerEmergency: async () => {
        const res = await api.post('/emergency/trigger');
        return res.data;
    },
    verifyOtp: async (otp) => {
        const res = await api.post('/emergency/verify-otp', { otp });
        return res.data;
    },
    fetchClaims: async () => {
        const res = await api.get('/claims');
        set({ claims: res.data });
    },
    submitClaim: async (data) => {
        await api.post('/claims', data);
        const res = await api.get('/claims');
        set({ claims: res.data });
    }
}));
