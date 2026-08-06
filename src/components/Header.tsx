import React from 'react';
import { Sparkles, Calendar, Plus, CheckCircle2, DollarSign, Users, Store, User, LogIn, Wand2, UserPlus } from 'lucide-react';
import { EventProject, UserProfile } from '../types';

interface HeaderProps {
  events: EventProject[];
  activeEvent: EventProject | null;
  onSelectEvent: (event: EventProject) => void;
  onNewEvent: () => void;
  activeTab: 'dashboard' | 'studio' | 'vendors' | 'budget' | 'gallery' | 'aitools';
  setActiveTab: (tab: 'dashboard' | 'studio' | 'vendors' | 'budget' | 'gallery' | 'aitools') => void;
  completedTasksCount: number;
  totalTasksCount: number;
  vendorCount: number;
  currentUser: UserProfile;
  onOpenAuthModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  events,
  activeEvent,
  onSelectEvent,
  onNewEvent,
  activeTab,
  setActiveTab,
  completedTasksCount,
  totalTasksCount,
  vendorCount,
  currentUser,
  onOpenAuthModal
}) => {

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-emerald-500 p-0.5 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-rose-200 to-emerald-200 bg-clip-text text-transparent">
                  Decor
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  AI Event Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Intelligent theme synthesis & vendor communication platform
              </p>
            </div>
          </div>

          {/* Event Selector & Actions */}
          <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
            {events.length > 0 && (
              <div className="relative flex-1 sm:flex-initial min-w-[200px]">
                <div className="flex items-center text-xs text-slate-400 mb-1">
                  <Calendar className="w-3 h-3 mr-1 text-amber-400" />
                  <span>Active Event</span>
                </div>
                <select
                  value={activeEvent?.id || ''}
                  onChange={(e) => {
                    const found = events.find((ev) => ev.id === e.target.value);
                    if (found) onSelectEvent(found);
                  }}
                  className="w-full bg-slate-800 text-slate-100 text-sm font-medium rounded-lg px-3 py-1.5 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer"
                >
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title} ({ev.eventType})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={onNewEvent}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition duration-150 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Event</span>
            </button>

            {/* Account / User Profile button */}
            <button
              onClick={onOpenAuthModal}
              className="flex items-center space-x-2 p-1.5 pl-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer text-xs"
              title="Account & Persona Settings"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-lg object-cover border border-amber-500/40"
              />
              <div className="text-left hidden md:block">
                <div className="font-bold text-slate-200 text-[11px] leading-tight flex items-center space-x-1">
                  <span>{currentUser.name}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ${currentUser.isLoggedIn ? 'bg-emerald-400' : 'bg-rose-500'}`} />
                </div>
                <div className="text-[9px] text-amber-400/90">{currentUser.accountTier}</div>
              </div>
            </button>
          </div>
        </div>


        {/* Quick Active Event Summary Bar */}
        {activeEvent && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-y-2">
            <div className="flex items-center space-x-4">
              <span className="flex items-center text-slate-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-ping" />
                {activeEvent.eventType}
              </span>
              <span className="hidden sm:inline-block text-slate-600">•</span>
              <span className="flex items-center text-slate-400">
                <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
                {activeEvent.date}
              </span>
              <span className="hidden sm:inline-block text-slate-600">•</span>
              <span className="flex items-center text-slate-400">
                <Users className="w-3.5 h-3.5 mr-1 text-slate-500" />
                {activeEvent.guestCount} Guests
              </span>
              <span className="hidden sm:inline-block text-slate-600">•</span>
              <span className="flex items-center text-amber-300/90 font-medium">
                <DollarSign className="w-3.5 h-3.5 mr-0.5 text-amber-400" />
                ${activeEvent.budget.toLocaleString()} Budget
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                Tasks: {completedTasksCount}/{totalTasksCount}
              </span>
              <span className="flex items-center">
                <Store className="w-3.5 h-3.5 mr-1 text-amber-400" />
                Vendors: {vendorCount}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-950 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-2 overflow-x-auto scrollbar-none gap-2">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>📊 Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('studio')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                activeTab === 'studio'
                  ? 'bg-gradient-to-r from-amber-500/20 to-rose-500/20 text-amber-300 border border-amber-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>AI Theme Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('aitools')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                activeTab === 'aitools'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold'
                  : 'bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>✨ AI Tools Suite</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-slate-950 text-amber-300 border border-amber-500/30">NEW</span>
            </button>

            <button
              onClick={() => setActiveTab('vendors')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                activeTab === 'vendors'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>✉️ Vendor Hub & RFPs</span>
            </button>

            <button
              onClick={() => setActiveTab('budget')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                activeTab === 'budget'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>📋 Budget & Tasks</span>
            </button>

            <button
              onClick={() => setActiveTab('gallery')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                activeTab === 'gallery'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>🖼️ Blueprints</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            {!currentUser.isLoggedIn && (
              <button
                onClick={onOpenAuthModal}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs flex items-center space-x-1 shadow transition cursor-pointer shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Register Account</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
