import React, { useState, useRef } from 'react';
import { UserRole, UserSession } from '../types';
import { LandingHero } from './LandingHero';
import { 
  Zap, 
  UserCheck, 
  Users, 
  ShieldAlert, 
  Store, 
  ArrowRight, 
  Lock, 
  Mail, 
  CheckSquare, 
  Square,
  Sparkles,
  CheckCircle2,
  KeyRound,
  Info
} from 'lucide-react';

interface Props {
  onLogin: (session: UserSession) => void;
}

export const LoginPortal: React.FC<Props> = ({ onLogin }) => {
  const formRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState<string>('visitor@eventos.ai');
  const [password, setPassword] = useState<string>('demo123');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [showForgotMsg, setShowForgotMsg] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const demoAccounts = [
    {
      role: 'visitor' as UserRole,
      title: 'Visitor / Fan',
      email: 'visitor@eventos.ai',
      name: 'Alex Johnson (Visitor)',
      icon: UserCheck,
      color: 'border-blue-500/50 bg-blue-600/10 text-blue-400',
      badge: 'Visitor Dashboard'
    },
    {
      role: 'organizer' as UserRole,
      title: 'Organizer Command',
      email: 'organizer@eventos.ai',
      name: 'Director Marcus Vance',
      icon: Users,
      color: 'border-purple-500/50 bg-purple-600/10 text-purple-400',
      badge: 'Ops Command'
    },
    {
      role: 'security' as UserRole,
      title: 'Security Force',
      email: 'security@eventos.ai',
      name: 'Commander David Miller',
      icon: ShieldAlert,
      color: 'border-red-500/50 bg-red-600/10 text-red-400',
      badge: 'Security Triage'
    },
    {
      role: 'vendor' as UserRole,
      title: 'Vendor / Merchant',
      email: 'vendor@eventos.ai',
      name: 'Elena Rostova (Green Bowl)',
      icon: Store,
      color: 'border-amber-500/50 bg-amber-600/10 text-amber-400',
      badge: 'POS & Demand Intel'
    }
  ];

  const handleSelectDemoUser = (demo: typeof demoAccounts[0]) => {
    setEmail(demo.email);
    setPassword('demo123');
    setErrorMsg('');

    const session: UserSession = {
      name: demo.name,
      email: demo.email,
      role: demo.role,
      loggedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (rememberMe) {
      localStorage.setItem('eventos_session', JSON.stringify(session));
    } else {
      sessionStorage.setItem('eventos_session', JSON.stringify(session));
    }
    onLogin(session);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Match credentials with demo users
    const matched = demoAccounts.find((acc) => acc.email.toLowerCase() === email.toLowerCase().trim());
    
    if (!matched) {
      // Default to visitor if custom email entered
      const session: UserSession = {
        name: email.split('@')[0] || 'Authorized User',
        email: email,
        role: 'visitor',
        loggedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      if (rememberMe) localStorage.setItem('eventos_session', JSON.stringify(session));
      onLogin(session);
      return;
    }

    const session: UserSession = {
      name: matched.name,
      email: matched.email,
      role: matched.role,
      loggedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (rememberMe) localStorage.setItem('eventos_session', JSON.stringify(session));
    onLogin(session);
  };

  return (
    <div className="min-h-screen py-12 px-4 relative overflow-hidden bg-slate-950 flex flex-col items-center justify-center">
      
      {/* Background Ambient Neon Lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>

      {/* Landing Page Hero Section */}
      <LandingHero onGetStarted={handleScrollToForm} />

      <div ref={formRef} className="max-w-xl w-full glass-panel p-8 md:p-10 relative z-10 border border-slate-800 shadow-2xl space-y-6">
        
        {/* Header Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 shadow-xl shadow-blue-500/25 mb-3 animate-bounce">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Sign In to Event<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">OS</span> AI
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise Event Intelligence & Multi-Role Access Control
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all"
                placeholder="e.g. visitor@eventos.ai"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-slate-900 border-slate-700 rounded focus:ring-0"
              />
              <span>Remember Me</span>
            </label>

            <button
              type="button"
              onClick={() => setShowForgotMsg(!showForgotMsg)}
              className="text-blue-400 hover:underline font-medium"
            >
              Forgot Password?
            </button>
          </div>

          {showForgotMsg && (
            <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-xs text-blue-300 flex items-center space-x-2">
              <Info className="w-4 h-4 shrink-0 text-blue-400" />
              <span>For demo access, select any Demo Account below or use password <strong>demo123</strong>.</span>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="space-y-2 pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleSelectDemoUser(demoAccounts[0])}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold rounded-xl text-xs transition-all"
            >
              Continue as Demo Visitor
            </button>
          </div>

        </form>

        {/* Quick Demo Accounts Grid */}
        <div className="border-t border-slate-800/80 pt-5 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
            Or Click a Demo Account to Instant Sign In
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {demoAccounts.map((acc) => {
              const Icon = acc.icon;
              return (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => handleSelectDemoUser(acc)}
                  className={`p-3 rounded-xl border transition-all text-left flex items-start space-x-2.5 hover:scale-[1.02] ${acc.color}`}
                >
                  <Icon className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="overflow-hidden">
                    <div className="font-bold text-xs text-white truncate">{acc.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">{acc.email}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
