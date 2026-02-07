
import React, { useState } from 'react';
import { Lock, ArrowRight, User } from 'lucide-react';

interface LoginGateProps {
  onAuthenticated: () => void;
  onAdminAuthenticated: () => void;
  onBack: () => void;
}

const LoginGate: React.FC<LoginGateProps> = ({ onAuthenticated, onAdminAuthenticated, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin / Editor Access
    if (username.toLowerCase() === 'oblisk' && password === '1234') {
      onAdminAuthenticated();
      return;
    }

    // Standard Client Access
    if (password === 'oblisk2024' || password === 'demo' || password === 'admin' || password === '0000') {
      onAuthenticated();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#545e46 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 text-sm font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest z-10"
      >
        ← Back to Website
      </button>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative z-10 border border-gray-100 animate-in fade-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#545e46] rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 text-center">Client Portal</h2>
          <p className="text-gray-500 text-center mt-2 text-sm">Enter your credentials to access the OBLISK suite.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username (Optional)"
                className="w-full p-4 pl-12 border border-gray-200 rounded-xl bg-gray-50 text-left text-lg outline-none focus:ring-2 focus:ring-[#545e46]/20 focus:border-[#545e46] transition-all"
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`w-full p-4 pl-12 border rounded-xl bg-gray-50 text-left text-lg font-bold outline-none focus:ring-2 transition-all ${error ? 'border-red-300 focus:ring-red-200 bg-red-50 text-red-900' : 'border-gray-200 focus:ring-[#545e46]/20 focus:border-[#545e46]'}`}
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-[#545e46] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
          >
            Access Suite <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Protected Area. Authorized Personnel Only.
          </p>
        </div>
      </div>
      
      <div className="mt-8 flex items-center gap-2 opacity-80">
        <img 
            src="1000246867.png" 
            alt="OBLISK" 
            className="h-8 object-contain" 
        />
        <span className="font-bold text-gray-500 tracking-widest text-xs mt-1">POWERED BY OBLISK</span>
      </div>
    </div>
  );
};

export default LoginGate;
