import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardHome } from './pages/DashboardHome';
import { EmergencyHub } from './pages/EmergencyHub';
import { Transactions } from './pages/Transactions';
import { Claims } from './pages/Claims';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/emergency" element={<EmergencyHub />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/claims" element={<Claims />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
      <Toaster position="top-right" 
               toastOptions={{
                   className: '',
                   style: {
                       border: '1px solid #f3f4f6',
                       padding: '16px',
                       color: '#111827',
                       boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                   },
               }} 
      />
    </>
  );
}

export default App;
