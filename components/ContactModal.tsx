import React from 'react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-surface-dark w-full max-w-md p-8 rounded-sm shadow-2xl animate-fade-in-up border border-gray-100 dark:border-white/10">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
                <h3 className="font-display text-2xl mb-6 text-black dark:text-white">Contact Us</h3>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); onClose(); }}>
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2 text-gray-500">Name</label>
                        <input type="text" className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-white/10 p-3 text-sm focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all dark:text-white" required />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2 text-gray-500">Email</label>
                        <input type="email" className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-white/10 p-3 text-sm focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all dark:text-white" required />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2 text-gray-500">Message</label>
                        <textarea className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-white/10 p-3 text-sm focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none h-32 transition-all dark:text-white" required></textarea>
                    </div>
                    <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-accent-gold dark:hover:bg-accent-gold hover:text-white dark:hover:text-white transition-all duration-300">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactModal;