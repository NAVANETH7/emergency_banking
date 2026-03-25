import React from 'react';

export const Input = ({ label, className = '', ...props }) => {
    return (
        <div className="w-full mb-4">
            {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <input 
                className={`w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow ${className}`}
                {...props}
            />
        </div>
    );
};
