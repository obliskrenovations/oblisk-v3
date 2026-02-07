import React from 'react';
import { Calendar } from 'lucide-react';

export const ConsultationCTA: React.FC = () => {
    return (
        <button
            className="fixed bottom-8 right-8 z-[60] bg-gold text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold tracking-widest text-xs uppercase hover:bg-obsidian hover:scale-105 transition-all duration-300 animate-fade-up"
            onClick={() => window.location.href = '#contact'}
        >
            <Calendar size={18} />
            <span>Consultation Booking</span>
        </button>
    );
};
