import React, { useState } from 'react';
import { Sparkles, Store, Mail, CheckCircle2, DollarSign, Calendar, Users, MapPin, ArrowRight, Palette, Layers, Award, Clock, Filter, Plus, Search, X, FileText, AlertCircle, Check, Wand2 } from 'lucide-react';
import { EventProject, Vendor, VendorInquiryRFP, ChecklistItem, VendorCategory } from '../types';

interface DashboardProps {
  activeEvent: EventProject | null;
  vendors: Vendor[];
  rfpHistory: VendorInquiryRFP[];
  checklistItems: ChecklistItem[];
  onNavigateTab: (tab: 'dashboard' | 'studio' | 'vendors' | 'budget' | 'gallery' | 'aitools') => void;
  onNewEvent: () => void;
  onToggleChecklist?: (id: string) => void;
  onAddChecklistItem?: (item: ChecklistItem) => void;
}

export interface TimelineEventItem {
  id: string;
  type: 'checklist' | 'vendor_rfp' | 'vendor_contract' | 'vendor_payment' | 'event_day';
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  vendorName?: string;
  vendorCategory?: VendorCategory;
  amount?: number;
  notes?: string;
  originalChecklistId?: string;
  originalVendorId?: string;
}

export const Dashboard: React.FC<DashboardProps> = ({
  activeEvent,
  vendors,
  rfpHistory,
  checklistItems,
  onNavigateTab,
  onNewEvent,
  onToggleChecklist,
  onAddChecklistItem
}) => {
  const savedTheme = activeEvent?.savedTheme;
  const eventChecklist = checklistItems.filter(c => c.eventId === (activeEvent?.id || 'evt-1'));
  const completedTasks = eventChecklist.filter(c => c.completed).length;

  const engagedVendors = vendors.filter(v => v.status !== 'Recommended');

  // Timeline Filter & State
  const [filterTab, setFilterTab] = useState<'all' | 'upcoming' | 'checklist' | 'vendor' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Add Custom Milestone Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [mTitle, setMTitle] = useState('');
  const [mCategory, setMCategory] = useState<string>('Stage & Backdrops');
  const [mDueDate, setMDueDate] = useState('2027-04-15');
  const [mNotes, setMNotes] = useState('');

  // Generate Chronological Timeline Items
  const rawTimelineItems: TimelineEventItem[] = [];

  if (activeEvent) {
    // 1. Add Checklist Items
    eventChecklist.forEach(item => {
      rawTimelineItems.push({
        id: `chk-${item.id}`,
        type: 'checklist',
        title: item.title,
        category: item.category,
        date: item.dueDate || activeEvent.date,
        completed: item.completed,
        notes: item.notes,
        originalChecklistId: item.id
      });
    });

    // 2. Add Vendor Deadlines & Milestones
    vendors.forEach(v => {
      if (v.status === 'Contract Signed') {
        rawTimelineItems.push({
          id: `ven-contract-${v.id}`,
          type: 'vendor_contract',
          title: `Signed Contract & Final Specs: ${v.name}`,
          category: v.category,
          date: '2027-03-25',
          completed: true,
          vendorName: v.name,
          vendorCategory: v.category,
          amount: v.quotedPrice,
          notes: `Contract confirmed. ${v.specialty}`,
          originalVendorId: v.id
        });
        rawTimelineItems.push({
          id: `ven-pay-${v.id}`,
          type: 'vendor_payment',
          title: `Final Balance Payment & Delivery Load-In: ${v.name}`,
          category: v.category,
          date: '2027-05-01',
          completed: false,
          vendorName: v.name,
          vendorCategory: v.category,
          amount: v.quotedPrice,
          notes: `Schedule load-in timeslot with venue manager.`,
          originalVendorId: v.id
        });
      } else if (v.status === 'Proposal Received') {
        rawTimelineItems.push({
          id: `ven-prop-${v.id}`,
          type: 'vendor_rfp',
          title: `Review & Sign Proposal: ${v.name}`,
          category: v.category,
          date: '2027-03-20',
          completed: false,
          vendorName: v.name,
          vendorCategory: v.category,
          amount: v.quotedPrice,
          notes: v.notes || 'Proposal under review.',
          originalVendorId: v.id
        });
      } else if (v.status === 'Inquiry Sent') {
        rawTimelineItems.push({
          id: `ven-inq-${v.id}`,
          type: 'vendor_rfp',
          title: `RFP Follow-Up & Quote Target: ${v.name}`,
          category: v.category,
          date: '2027-03-18',
          completed: false,
          vendorName: v.name,
          vendorCategory: v.category,
          notes: 'Awaiting vendor quote and technical availability.',
          originalVendorId: v.id
        });
      }
    });

    // 3. Add Event Day Cornerstone Milestone
    rawTimelineItems.push({
      id: `evt-main-${activeEvent.id}`,
      type: 'event_day',
      title: `🎉 EVENT DAY: ${activeEvent.title}`,
      category: 'Venue & Space',
      date: activeEvent.date,
      completed: false,
      notes: `${activeEvent.guestCount} Guests • ${activeEvent.location}`
    });
  }

  // Sort Chronologically (by Date ascending)
  const sortedTimelineItems = [...rawTimelineItems].sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  // Filter Items
  const filteredTimelineItems = sortedTimelineItems.filter(item => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchVendor = item.vendorName?.toLowerCase().includes(q);
      if (!matchTitle && !matchCat && !matchVendor) return false;
    }

    if (filterTab === 'upcoming') return !item.completed;
    if (filterTab === 'completed') return item.completed;
    if (filterTab === 'checklist') return item.type === 'checklist';
    if (filterTab === 'vendor') return item.type.startsWith('vendor');
    return true;
  });

  // Timeline Progress Statistics
  const totalTimelineCount = sortedTimelineItems.length;
  const completedTimelineCount = sortedTimelineItems.filter(i => i.completed).length;
  const progressPercent = totalTimelineCount > 0 ? Math.round((completedTimelineCount / totalTimelineCount) * 100) : 0;
  const nextPendingItem = sortedTimelineItems.find(i => !i.completed && i.type !== 'event_day');

  const formatDateLabel = (dateStr: string) => {
    if (!dateStr) return 'TBD';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getRelativeBadge = (dateStr: string, isCompleted: boolean) => {
    if (isCompleted) {
      return { text: 'Completed', cls: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
    }
    if (!dateStr) return { text: 'Pending', cls: 'bg-slate-800 text-slate-400 border-slate-700' };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);

    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)}d overdue`, cls: 'bg-rose-500/10 text-rose-400 border-rose-500/30 font-bold' };
    } else if (diffDays === 0) {
      return { text: 'Today', cls: 'bg-amber-500 text-slate-950 font-extrabold border-amber-400 animate-pulse' };
    } else if (diffDays === 1) {
      return { text: 'Tomorrow', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
    } else {
      return { text: `In ${diffDays} days`, cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20' };
    }
  };

  const handleCreateCustomMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mTitle.trim() || !activeEvent) return;

    if (onAddChecklistItem) {
      onAddChecklistItem({
        id: `chk-custom-${Date.now()}`,
        eventId: activeEvent.id,
        title: mTitle,
        category: mCategory,
        dueDate: mDueDate,
        completed: false,
        notes: mNotes
      });
    }

    setIsAddModalOpen(false);
    setMTitle('');
    setMNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Hero Spotlight */}
      {activeEvent ? (
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Ambient Glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {activeEvent.eventType}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  {activeEvent.venueStyle}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
                {activeEvent.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5 text-amber-400" />
                  {formatDateLabel(activeEvent.date)}
                </span>
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1.5 text-amber-400" />
                  {activeEvent.guestCount} Guests
                </span>
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1.5 text-amber-400" />
                  {activeEvent.location}
                </span>
                <span className="flex items-center text-amber-300 font-bold">
                  <DollarSign className="w-4 h-4 mr-0.5 text-amber-400" />
                  ${activeEvent.budget.toLocaleString()} Budget
                </span>
              </div>

              <p className="text-xs text-slate-400 italic bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                "{activeEvent.vibeDescription}"
              </p>
            </div>

            {/* Task Completion Donut Chart Widget */}
            <div className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4.5 flex items-center space-x-4 shrink-0 shadow-xl backdrop-blur-sm">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 44 44">
                  {/* Background Track Circle */}
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="stroke-slate-800"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  {/* Progress Fill Ring */}
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="stroke-amber-400 transition-all duration-700 ease-out"
                    strokeWidth="4"
                    strokeDasharray={113.097}
                    strokeDashoffset={113.097 - ((eventChecklist.length > 0 ? Math.round((completedTasks / eventChecklist.length) * 100) : 0) / 100) * 113.097}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-black text-slate-100 leading-none">
                    {eventChecklist.length > 0 ? Math.round((completedTasks / eventChecklist.length) * 100) : 0}%
                  </span>
                </div>
              </div>

              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                  Task Completion
                </span>
                <p className="text-sm font-extrabold text-slate-100">
                  {completedTasks} / {eventChecklist.length} Done
                </p>
                <span className="text-[11px] text-slate-400 font-medium block">
                  {eventChecklist.length - completedTasks === 0 ? 'All tasks complete! 🎉' : `${eventChecklist.length - completedTasks} task(s) remaining`}
                </span>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3 min-w-[280px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Recommended Actions
              </span>

              {!savedTheme ? (
                <button
                  onClick={() => onNavigateTab('studio')}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center justify-between shadow-lg cursor-pointer"
                >
                  <span className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Theme Concept</span>
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onNavigateTab('vendors')}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center justify-between shadow-lg cursor-pointer"
                >
                  <span className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Draft AI Vendor RFPs</span>
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={() => onNavigateTab('budget')}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-xs flex items-center justify-between border border-slate-800 cursor-pointer"
              >
                <span>View Budget & Tasks</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-slate-100">No Active Event Selected</h2>
          <p className="text-xs text-slate-400">Create a new event project to start generating AI decor themes and sending vendor RFPs.</p>
          <button
            onClick={onNewEvent}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg cursor-pointer"
          >
            Create First Event Project
          </button>
        </div>
      )}

      {/* Grid Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Active Theme Spotlight Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                <Palette className="w-4 h-4" />
                <span>AI Decor Concept</span>
              </span>
              {savedTheme && (
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                  {savedTheme.aestheticCategory}
                </span>
              )}
            </div>

            {savedTheme ? (
              <div className="space-y-3">
                <h3 className="text-lg font-extrabold text-slate-100">{savedTheme.themeTitle}</h3>
                <p className="text-xs italic text-amber-200/80">"{savedTheme.tagline}"</p>

                {/* Color Chips */}
                <div className="flex items-center space-x-2 pt-1">
                  {savedTheme.colorPalette.slice(0, 5).map((c, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-lg border border-white/10 shadow-sm"
                      style={{ backgroundColor: c.hex }}
                      title={`${c.name} (${c.hex})`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-slate-400 space-y-2">
                <p>No theme concept saved for this event yet.</p>
                <button
                  onClick={() => onNavigateTab('studio')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700 cursor-pointer"
                >
                  Generate with AI Studio
                </button>
              </div>
            )}
          </div>

          {savedTheme && (
            <button
              onClick={() => onNavigateTab('studio')}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 pt-3 border-t border-slate-800 cursor-pointer"
            >
              <span>Explore Full Spatial Decor Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Vendor Outreach Pipeline Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                <Store className="w-4 h-4" />
                <span>Vendor Pipeline</span>
              </span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                {engagedVendors.length} Engaged
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Total Recommended Partners</span>
                <span className="font-bold text-slate-100">{vendors.length}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Sent RFPs & Inquiries</span>
                <span className="font-bold text-amber-400">{rfpHistory.length}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Proposals & Contracts</span>
                <span className="font-bold text-emerald-400">
                  {vendors.filter(v => v.status === 'Contract Signed' || v.status === 'Proposal Received').length}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('vendors')}
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 pt-3 border-t border-slate-800 cursor-pointer"
          >
            <span>Open Vendor Hub & RFP Generator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Milestones Summary Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Execution Progress</span>
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 font-bold">
                {progressPercent}% Complete
              </span>
            </div>

            <div className="space-y-2">
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {nextPendingItem ? (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                    <span>Next Milestone</span>
                    <span>{formatDateLabel(nextPendingItem.date)}</span>
                  </div>
                  <p className="font-bold text-slate-200 truncate">{nextPendingItem.title}</p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold">
                  ✓ All scheduled timeline milestones completed!
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('budget')}
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 pt-3 border-t border-slate-800 cursor-pointer"
          >
            <span>Manage All Tasks & Budget</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* CHRONOLOGICAL EVENT TIMELINE VIEW SECTION */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Timeline Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <Clock className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-extrabold text-slate-100 tracking-tight">
                Chronological Planning Timeline & Vendor Deadlines
              </h2>
            </div>
            <p className="text-xs text-slate-400 pl-9">
              Unified timeline combining decor checklist milestones, vendor contract deadlines, and key event production targets.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Milestone</span>
            </button>
          </div>
        </div>

        {/* Timeline Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none py-0.5">
            <button
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                filterTab === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              All Timeline ({totalTimelineCount})
            </button>

            <button
              onClick={() => setFilterTab('upcoming')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                filterTab === 'upcoming'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Upcoming ({totalTimelineCount - completedTimelineCount})
            </button>

            <button
              onClick={() => setFilterTab('checklist')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                filterTab === 'checklist'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Checklist Tasks
            </button>

            <button
              onClick={() => setFilterTab('vendor')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                filterTab === 'vendor'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Vendor Deadlines
            </button>

            <button
              onClick={() => setFilterTab('completed')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                filterTab === 'completed'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Completed ({completedTimelineCount})
            </button>
          </div>

          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search timeline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Timeline Event Node Stream */}
        {filteredTimelineItems.length === 0 ? (
          <div className="text-center py-12 bg-slate-950/60 rounded-2xl border border-slate-800/80 space-y-3">
            <Clock className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400">No timeline items match your current filter query.</p>
            <button
              onClick={() => { setFilterTab('all'); setSearchQuery(''); }}
              className="px-3.5 py-1.5 bg-slate-800 text-amber-300 rounded-lg text-xs font-bold hover:bg-slate-700 cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
            {filteredTimelineItems.map((item) => {
              const badge = getRelativeBadge(item.date, item.completed);
              const isEventDay = item.type === 'event_day';

              return (
                <div key={item.id} className="relative group">
                  {/* Timeline Node Point Marker */}
                  <div
                    className={`absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs shadow-md transition ${
                      isEventDay
                        ? 'bg-amber-500 border-amber-300 text-slate-950 ring-4 ring-amber-500/20'
                        : item.completed
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : item.type.startsWith('vendor')
                        ? 'bg-slate-900 border-amber-400 text-amber-400'
                        : 'bg-slate-900 border-slate-600 text-slate-400'
                    }`}
                  >
                    {isEventDay ? (
                      <Award className="w-3.5 h-3.5" />
                    ) : item.completed ? (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    ) : item.type.startsWith('vendor') ? (
                      <Store className="w-3 h-3" />
                    ) : (
                      <Calendar className="w-3 h-3" />
                    )}
                  </div>

                  {/* Timeline Card Body */}
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border transition shadow-lg ${
                      isEventDay
                        ? 'bg-gradient-to-r from-amber-500/15 via-slate-900 to-rose-500/15 border-amber-500/40 ring-1 ring-amber-500/30'
                        : item.completed
                        ? 'bg-slate-950/80 border-slate-800/80 opacity-80'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1.5 max-w-xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-900 text-amber-400 border border-slate-800">
                            {item.category}
                          </span>

                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.cls}`}>
                            {badge.text}
                          </span>

                          <span className="text-[11px] font-semibold text-slate-400 flex items-center">
                            <Calendar className="w-3 h-3 mr-1 text-slate-500" />
                            {formatDateLabel(item.date)}
                          </span>
                        </div>

                        <h3 className={`text-sm font-bold ${item.completed ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                          {item.title}
                        </h3>

                        {item.notes && (
                          <p className="text-xs text-slate-400 italic">
                            {item.notes}
                          </p>
                        )}
                      </div>

                      {/* Right Action Area */}
                      <div className="flex items-center space-x-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                        {item.type === 'checklist' && item.originalChecklistId && onToggleChecklist && (
                          <button
                            onClick={() => onToggleChecklist(item.originalChecklistId!)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer ${
                              item.completed
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                            }`}
                          >
                            <CheckCircle2 className={`w-3.5 h-3.5 ${item.completed ? 'text-emerald-400' : 'text-slate-500'}`} />
                            <span>{item.completed ? 'Completed' : 'Mark Done'}</span>
                          </button>
                        )}

                        {item.type.startsWith('vendor') && (
                          <button
                            onClick={() => onNavigateTab('vendors')}
                            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                          >
                            <Store className="w-3.5 h-3.5 text-amber-400" />
                            <span>Vendor RFP</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Custom Milestone Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  <Clock className="w-4 h-4" />
                </span>
                <h3 className="text-base font-bold text-slate-100">Add Timeline Milestone</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-500 hover:text-slate-300 transition p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomMilestone} className="space-y-3 text-xs text-slate-200">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Milestone Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Finalize floral arch installation height"
                  value={mTitle}
                  onChange={(e) => setMTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Category</label>
                  <select
                    value={mCategory}
                    onChange={(e) => setMCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  >
                    <option value="Floral & Botany">Floral & Botany</option>
                    <option value="Lighting & FX">Lighting & FX</option>
                    <option value="Stage & Backdrops">Stage & Backdrops</option>
                    <option value="Catering & Dining">Catering & Dining</option>
                    <option value="Furniture & Rentals">Furniture & Rentals</option>
                    <option value="Photography & Video">Photography & Video</option>
                    <option value="Sound & AV">Sound & AV</option>
                    <option value="Venue & Space">Venue & Space</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Due Date *</label>
                  <input
                    type="date"
                    required
                    value={mDueDate}
                    onChange={(e) => setMDueDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Notes / Instructions</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Coordinate with Derrick at Aura Stage regarding rigging points."
                  value={mNotes}
                  onChange={(e) => setMNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold cursor-pointer shadow-md"
                >
                  Add Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

