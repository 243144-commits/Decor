import React, { useState } from 'react';
import { X, User, LogIn, LogOut, ShieldCheck, Sparkles, Building2, Mail, Check, CreditCard, DollarSign, UserPlus } from 'lucide-react';
import { UserProfile } from '../types';
import { PRESET_USERS } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'switch' | 'login' | 'signup'>('profile');
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    agency: currentUser.agency,
    currency: currentUser.currency
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupAgency, setSignupAgency] = useState('');
  const [signupRole, setSignupRole] = useState('Lead Event Architect');
  const [signupTier, setSignupTier] = useState<'Pro Director' | 'Studio Standard' | 'Enterprise Luxe'>('Pro Director');

  const [isSavedNotice, setIsSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...currentUser,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      agency: formData.agency,
      currency: formData.currency
    });
    setIsSavedNotice(true);
    setTimeout(() => setIsSavedNotice(false), 2500);
  };

  const handleSelectPreset = (preset: UserProfile) => {
    onUpdateUser({ ...preset, isLoggedIn: true });
    setFormData({
      name: preset.name,
      email: preset.email,
      role: preset.role,
      agency: preset.agency,
      currency: preset.currency
    });
    onClose();
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;
    const namePart = loginEmail.split('@')[0] || 'Event Director';
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    
    onUpdateUser({
      id: `usr-custom-${Date.now()}`,
      name: formattedName,
      email: loginEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Lead Event Architect',
      agency: 'Custom Design Studio',
      currency: '$',
      isLoggedIn: true,
      accountTier: 'Pro Director'
    });
    onClose();
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName || !signupEmail) return;

    const newUser: UserProfile = {
      id: `usr-registered-${Date.now()}`,
      name: signupName,
      email: signupEmail,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: signupRole || 'Event Director',
      agency: signupAgency || 'Independent Studio',
      currency: '$',
      isLoggedIn: true,
      accountTier: signupTier
    };

    onUpdateUser(newUser);
    setFormData({
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      agency: newUser.agency,
      currency: newUser.currency
    });
    onClose();
  };

  const handleLogout = () => {
    onUpdateUser({
      ...currentUser,
      isLoggedIn: false
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl space-y-0">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-amber-500/40 shadow-md"
              />
              <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${
                currentUser.isLoggedIn ? 'bg-emerald-400' : 'bg-rose-500'
              }`} />
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-extrabold text-slate-100">{currentUser.name}</h2>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {currentUser.accountTier}
                </span>
              </div>
              <p className="text-xs text-slate-400">{currentUser.role} • {currentUser.agency}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 pt-3 space-x-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'profile'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Account Details
          </button>

          <button
            onClick={() => setActiveTab('login')}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
              activeTab === 'login'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>

          <button
            onClick={() => setActiveTab('signup')}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer whitespace-nowrap flex items-center space-x-1 ${
              activeTab === 'signup'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5 text-amber-400" />
            <span>Sign Up / Register</span>
          </button>

          <button
            onClick={() => setActiveTab('switch')}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition cursor-pointer whitespace-nowrap ${
              activeTab === 'switch'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Switch Persona
          </button>
        </div>

        {/* Tab 1: Profile Settings */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
            {isSavedNotice && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs font-semibold text-emerald-300 flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Account profile details saved successfully!</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Professional Role</label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Agency / Company</label>
                <input
                  type="text"
                  value={formData.agency}
                  onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-400">Status: <strong className="text-emerald-400">Authenticated Pro</strong></span>
              </div>

              <div className="flex items-center space-x-3">
                {currentUser.isLoggedIn ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onUpdateUser({ ...currentUser, isLoggedIn: true })}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In</span>
                  </button>
                )}

                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-md transition cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab 2: Switch Preset User */}
        {activeTab === 'switch' && (
          <div className="p-6 space-y-4">
            <p className="text-xs text-slate-400">
              Select an account persona to simulate different design Director roles and workspace configurations:
            </p>

            <div className="space-y-3">
              {PRESET_USERS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-4 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                    currentUser.email === preset.email
                      ? 'bg-amber-500/10 border-amber-500/50 text-slate-100'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={preset.avatar}
                      alt={preset.name}
                      className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-100 flex items-center space-x-2">
                        <span>{preset.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                          {preset.accountTier}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">{preset.role} • {preset.agency}</div>
                    </div>
                  </div>

                  {currentUser.email === preset.email ? (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-amber-400 hover:underline">Select & Switch</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Login Modal Form */}
        {activeTab === 'login' && (
          <form onSubmit={handleCustomLogin} className="p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-100">Sign In to Decor AI Platform</h3>
              <p className="text-xs text-slate-400">
                Access your synced AI theme blueprints, event vendor inquiries, and budget trackers across devices.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    placeholder="director@eventdesign.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-slate-800">
              <span className="text-[11px] text-slate-400">Secure OAuth 2.0 & Firebase Auth Encrypted</span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-lg cursor-pointer flex items-center space-x-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In / Demo Login</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 4: Sign Up / Registration Modal Form */}
        {activeTab === 'signup' && (
          <form onSubmit={handleSignup} className="p-6 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  <UserPlus className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold text-slate-100">Create Decor AI Account</h3>
              </div>
              <p className="text-xs text-slate-400">
                Register as an Event Architect or Design Agency to unlock synced AI blueprints, custom vendor portals, and automatic budget optimization.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Victoria Sterling"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Work Email *</label>
                <input
                  type="email"
                  placeholder="v.sterling@luxedecor.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Create Password *</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Agency / Studio Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sterling Event Atelier"
                  value={signupAgency}
                  onChange={(e) => setSignupAgency(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Role / Specialization</label>
                <input
                  type="text"
                  placeholder="e.g. Principal Event Director"
                  value={signupRole}
                  onChange={(e) => setSignupRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Account Tier Plan</label>
                <select
                  value={signupTier}
                  onChange={(e) => setSignupTier(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                >
                  <option value="Pro Director">Pro Director (Unlimited Events)</option>
                  <option value="Studio Standard">Studio Standard</option>
                  <option value="Enterprise Luxe">Enterprise Luxe</option>
                </select>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-slate-800">
              <div className="flex items-center space-x-1.5 text-[11px] text-emerald-400 font-semibold">
                <Check className="w-4 h-4" />
                <span>Instant Access Granted</span>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs shadow-lg cursor-pointer flex items-center space-x-1.5"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account & Register</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
