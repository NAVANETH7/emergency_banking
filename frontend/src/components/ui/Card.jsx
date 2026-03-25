import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, className = '', ...props }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white border border-gray-100 shadow-sm rounded-2xl p-6 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};
