import React from 'react';
import { Phone, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const StickyCallBar: React.FC = () => {
    const phone = config.demoUser.whatsapp;
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 z-[60] sm:hidden grid grid-cols-2 h-16 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-primary/10"
        >
            <a
                href={`tel:${phone}`}
                className="flex items-center justify-center gap-2 text-gray-600 border-r border-gray-100 active:bg-gray-50 transition-colors"
            >
                <Phone size={20} className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest">Llamar</span>
            </a>
            <a
                href="#contact"
                className="flex items-center justify-center gap-2 text-white bg-primary active:bg-primary/90 transition-colors"
            >
                <CalendarCheck size={20} className="text-white" />
                <span className="text-xs font-bold uppercase tracking-widest">Agendar</span>
            </a>
        </motion.div>
    );
};