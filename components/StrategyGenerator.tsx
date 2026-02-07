import React, { useState } from 'react';
import { generateSEOStrategy } from '../services/geminiService';

const StrategyGenerator: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [strategy, setStrategy] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await generateSEOStrategy("Oblisk", "www.oblisk.us");
            setStrategy(result);
        } catch (err) {
            setError("Something went wrong while communicating with our AI consultants. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="strategy" className="py-32 bg-surface-dark text-white border-t border-white/10">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">Oblisk Digital</span>
                    <h2 className="font-display text-3xl md:text-5xl text-white mb-6">Online Presence Strategy</h2>
                    <p className="text-gray-400 font-light max-w-2xl mx-auto">
                        We don't just build homes; we build authority. Generate a custom, AI-powered strategy to position Oblisk as the leader in luxury renovations on search engines and generative AI platforms.
                    </p>
                </div>

                <div className="bg-black/50 border border-white/10 p-8 md:p-12 rounded-sm backdrop-blur-sm">
                    {!strategy && !loading && (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-6xl text-white/20 mb-6">psychology</span>
                            <h3 className="font-display text-2xl mb-4">Ready to Dominate Search?</h3>
                            <p className="text-gray-500 mb-8 font-light">
                                Click below to have our AI analyze current trends and generate a bespoke SEO & Visibility roadmap for Oblisk.us.
                            </p>
                            <button 
                                onClick={handleGenerate}
                                className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium text-black transition duration-300 ease-out bg-white rounded-sm hover:bg-accent-gold hover:text-white"
                            >
                                <span className="absolute flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full group-hover:translate-x-0 ease">
                                    <span className="material-symbols-outlined">auto_awesome</span>
                                </span>
                                <span className="absolute flex items-center justify-center w-full h-full tracking-[0.2em] uppercase transition-all duration-300 transform group-hover:translate-x-full ease">
                                    Generate Strategy
                                </span>
                                <span className="relative invisible tracking-[0.2em] uppercase">Generate Strategy</span>
                            </button>
                        </div>
                    )}

                    {loading && (
                        <div className="text-center py-20 flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-white/10 border-t-accent-gold rounded-full animate-spin mb-6"></div>
                            <p className="text-accent-gold tracking-widest uppercase text-xs animate-pulse">Analyzing Search Patterns...</p>
                        </div>
                    )}

                    {error && (
                        <div className="text-center py-12">
                            <p className="text-red-400 mb-4">{error}</p>
                            <button onClick={handleGenerate} className="text-white underline hover:text-accent-gold">Try Again</button>
                        </div>
                    )}

                    {strategy && (
                        <div className="animate-fade-in">
                            <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                                <h3 className="font-display text-xl text-accent-gold">Strategic Roadmap</h3>
                                <button onClick={() => setStrategy(null)} className="text-xs text-gray-500 hover:text-white uppercase tracking-widest">Reset</button>
                            </div>
                            <div className="prose prose-invert prose-headings:font-display prose-headings:font-normal prose-h3:text-white prose-strong:text-accent-gold max-w-none font-light text-gray-300">
                                <div className="whitespace-pre-line leading-relaxed">
                                    {strategy.split('\n').map((line, i) => {
                                        if (line.startsWith('##')) return <h3 key={i} className="text-2xl mt-8 mb-4 text-white">{line.replace('##', '')}</h3>;
                                        if (line.startsWith('###')) return <h4 key={i} className="text-xl mt-6 mb-3 text-accent-gold">{line.replace('###', '')}</h4>;
                                        if (line.startsWith('-')) return <li key={i} className="ml-4 mb-2 list-disc">{line.replace('-', '')}</li>;
                                        return <p key={i} className="mb-4">{line}</p>;
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default StrategyGenerator;