import React, { useState } from 'react';
import { Store, Mail, Search, Star, Sparkles, Send, CheckCircle, FileText, Plus, DollarSign, ArrowRight, ExternalLink, RefreshCw, Layers } from 'lucide-react';
import { Vendor, EventProject, VendorInquiryRFP, VendorCategory, RFPMessageTone, AIThemeRecommendation } from '../types';

interface VendorHubProps {
  vendors: Vendor[];
  activeEvent: EventProject | null;
  rfpHistory: VendorInquiryRFP[];
  onAddVendor: (vendor: Vendor) => void;
  onSendRFP: (rfp: VendorInquiryRFP) => void;
  onUpdateVendorStatus: (vendorId: string, status: Vendor['status'], quotedPrice?: number) => void;
  savedTheme?: AIThemeRecommendation;
}

const CATEGORIES: VendorCategory[] = [
  'Floral & Botany',
  'Lighting & FX',
  'Stage & Backdrops',
  'Catering & Dining',
  'Furniture & Rentals',
  'Photography & Video',
  'Sound & AV',
  'Venue & Space'
];

export const VendorHub: React.FC<VendorHubProps> = ({
  vendors,
  activeEvent,
  rfpHistory,
  onAddVendor,
  onSendRFP,
  onUpdateVendorStatus,
  savedTheme
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // RFP Modal State
  const [isRfpModalOpen, setIsRfpModalOpen] = useState<boolean>(false);
  const [targetVendor, setTargetVendor] = useState<Vendor | null>(null);
  const [rfpTone, setRfpTone] = useState<RFPMessageTone>('Professional & Elegant');
  const [customNotes, setCustomNotes] = useState<string>('');
  const [isDrafting, setIsDrafting] = useState<boolean>(false);
  const [draftedSubject, setDraftedSubject] = useState<string>('');
  const [draftedBody, setDraftedBody] = useState<string>('');
  const [draftedQuote, setDraftedQuote] = useState<string>('');

  // Add Vendor Modal State
  const [isAddVendorOpen, setIsAddVendorOpen] = useState<boolean>(false);
  const [newVendorName, setNewVendorName] = useState<string>('');
  const [newVendorCategory, setNewVendorCategory] = useState<VendorCategory>('Floral & Botany');
  const [newVendorContact, setNewVendorContact] = useState<string>('');
  const [newVendorEmail, setNewVendorEmail] = useState<string>('');
  const [newVendorPhone, setNewVendorPhone] = useState<string>('');
  const [newVendorSpecialty, setNewVendorSpecialty] = useState<string>('');

  // Comparison State
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Filter logic
  const filteredVendors = vendors.filter((v) => {
    const matchesCategory = selectedCategory === 'All' || v.category === selectedCategory;
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle open RFP drawer
  const handleOpenRFP = (vendor: Vendor) => {
    setTargetVendor(vendor);
    setIsRfpModalOpen(true);
    setDraftedSubject('');
    setDraftedBody('');
    setDraftedQuote('');
    setCustomNotes('');
    
    // Auto trigger initial draft
    triggerAIDraft(vendor, rfpTone, '');
  };

  const triggerAIDraft = async (vendor: Vendor, tone: RFPMessageTone, notes: string) => {
    setIsDrafting(true);
    try {
      const response = await fetch('/api/ai/draft-rfp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vendorName: vendor.name,
          vendorCategory: vendor.category,
          eventTitle: activeEvent?.title || 'Upcoming Event',
          eventType: activeEvent?.eventType || 'Wedding',
          date: activeEvent?.date || 'Flexible',
          guestCount: activeEvent?.guestCount || 100,
          location: activeEvent?.location || 'Downtown',
          budgetRange: `$${Math.round((activeEvent?.budget || 20000) * 0.25).toLocaleString()}`,
          themeTitle: savedTheme?.themeTitle || activeEvent?.vibeDescription || 'Custom Decor Concept',
          colorPalette: savedTheme?.colorPalette || [],
          customNotes: notes,
          tone
        })
      });

      const data = await response.json();
      if (data.success && data.rfp) {
        setDraftedSubject(data.rfp.subject);
        setDraftedBody(data.rfp.emailBody);
      }
    } catch (err) {
      console.error('Failed to generate RFP draft:', err);
    } finally {
      setIsDrafting(false);
    }
  };

  const handleSendRFP = () => {
    if (!targetVendor || !draftedBody) return;

    const newRfp: VendorInquiryRFP = {
      id: `rfp-${Date.now()}`,
      vendorId: targetVendor.id,
      eventId: activeEvent?.id || 'evt-default',
      vendorName: targetVendor.name,
      vendorCategory: targetVendor.category,
      subject: draftedSubject,
      emailBody: draftedBody,
      tone: rfpTone,
      sentStatus: 'sent',
      sentAt: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };

    onSendRFP(newRfp);
    onUpdateVendorStatus(targetVendor.id, 'Inquiry Sent');
    setIsRfpModalOpen(false);
  };

  const handleAddVendorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVendorName.trim()) return;

    const vendor: Vendor = {
      id: `v-${Date.now()}`,
      name: newVendorName.trim(),
      category: newVendorCategory,
      contactName: newVendorContact.trim() || 'Contact Representative',
      email: newVendorEmail.trim() || 'contact@vendor.com',
      phone: newVendorPhone.trim() || '+1 (555) 000-0000',
      city: activeEvent?.location || 'Chicago, IL',
      rating: 4.8,
      priceTier: '$$$',
      specialty: newVendorSpecialty.trim() || 'Custom event design & decor execution',
      status: 'Recommended'
    };

    onAddVendor(vendor);
    setIsAddVendorOpen(false);
    setNewVendorName('');
    setNewVendorContact('');
    setNewVendorEmail('');
    setNewVendorPhone('');
    setNewVendorSpecialty('');
  };

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter((item) => item !== id));
    } else {
      if (compareList.length >= 3) return; // max 3
      setCompareList([...compareList, id]);
    }
  };

  const comparedVendors = vendors.filter((v) => compareList.includes(v.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Store className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-100">Vendor Management & AI Communication</h1>
          </div>
          <p className="text-sm text-slate-400 max-w-2xl">
            Streamline vendor inquiries with AI-generated RFPs tailored to your theme, compare quotes side-by-side, and manage contract statuses.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {compareList.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Compare Vendors ({compareList.length})</span>
            </button>
          )}

          <button
            onClick={() => setIsAddVendorOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs flex items-center space-x-1.5 border border-slate-700 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Add Partner Vendor</span>
          </button>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search vendor name, specialty, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <div className="text-xs text-slate-400">
            Showing <span className="font-bold text-amber-400">{filteredVendors.length}</span> vendors
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vendor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => {
          const isSelectedForCompare = compareList.includes(vendor.id);
          const vendorRfps = rfpHistory.filter((r) => r.vendorId === vendor.id);

          return (
            <div
              key={vendor.id}
              className={`bg-slate-900 border rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between transition-all ${
                isSelectedForCompare ? 'border-amber-500 ring-1 ring-amber-500/40' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 inline-block mb-1">
                      {vendor.category}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-100">{vendor.name}</h3>
                  </div>

                  <div className="flex items-center space-x-1 bg-amber-500/10 text-amber-400 px-2 py-1 rounded-md text-xs font-bold border border-amber-500/20">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{vendor.rating}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Contact: <strong className="text-slate-200">{vendor.contactName}</strong></span>
                    <span className="font-mono text-emerald-400 font-bold">{vendor.priceTier}</span>
                  </div>
                  <div>Email: <span className="text-slate-300">{vendor.email}</span></div>
                  <div>Phone: <span className="text-slate-300">{vendor.phone}</span></div>
                </div>

                {/* Specialty */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <strong className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">Specialty & Signature Style</strong>
                  <p className="line-clamp-2">{vendor.specialty}</p>
                </div>

                {/* Status & Quoted Price */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                    vendor.status === 'Contract Signed'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : vendor.status === 'Proposal Received'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : vendor.status === 'Inquiry Sent'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {vendor.status}
                  </span>

                  {vendor.quotedPrice ? (
                    <span className="font-extrabold text-amber-300">
                      Quote: ${vendor.quotedPrice.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-slate-500 text-[11px]">No quote yet</span>
                  )}
                </div>

                {/* Recent RFP notice if any */}
                {vendorRfps.length > 0 && (
                  <div className="text-[11px] text-amber-300/80 bg-amber-500/5 p-2 rounded-lg border border-amber-500/10 flex items-center space-x-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span className="truncate">Inquiry sent on {vendorRfps[0].sentAt}</span>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => toggleCompare(vendor.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${
                    isSelectedForCompare
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {isSelectedForCompare ? '✓ Compared' : '+ Compare'}
                </button>

                <button
                  onClick={() => handleOpenRFP(vendor)}
                  className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft AI RFP</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Inquiry History Section */}
      {rfpHistory.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Sent Inquiry Log & Vendor RFPs</span>
          </h2>

          <div className="divide-y divide-slate-800">
            {rfpHistory.map((rfp) => (
              <div key={rfp.id} className="py-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-100 text-sm">{rfp.vendorName}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-400">
                      {rfp.vendorCategory}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Sent {rfp.sentAt}
                    </span>
                  </div>

                  <span className="text-xs text-amber-300/90 italic">
                    Tone: {rfp.tone}
                  </span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
                  <strong className="text-slate-200 block">{rfp.subject}</strong>
                  <p className="line-clamp-3 text-slate-400 font-mono text-[11px] whitespace-pre-wrap">
                    {rfp.emailBody}
                  </p>
                </div>

                {rfp.vendorResponse && (
                  <div className="bg-blue-950/30 border border-blue-500/30 p-3 rounded-xl text-xs text-blue-200 space-y-1">
                    <strong className="text-blue-400 block text-[11px] font-bold">📩 Vendor Response Received:</strong>
                    <p>{rfp.vendorResponse}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI RFP Draft Modal / Drawer */}
      {isRfpModalOpen && targetVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100">
                    Draft AI RFP Inquiry for {targetVendor.name}
                  </h3>
                  <p className="text-xs text-slate-400">Category: {targetVendor.category}</p>
                </div>
              </div>
              <button
                onClick={() => setIsRfpModalOpen(false)}
                className="text-slate-400 hover:text-slate-200 text-xs px-2.5 py-1 rounded-lg bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1 text-xs text-slate-200">
              
              {/* Tone Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Tone & Voice Persona</label>
                  <select
                    value={rfpTone}
                    onChange={(e) => {
                      const newTone = e.target.value as RFPMessageTone;
                      setRfpTone(newTone);
                      triggerAIDraft(targetVendor, newTone, customNotes);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="Professional & Elegant">Professional & Elegant</option>
                    <option value="Warm & Friendly">Warm & Friendly</option>
                    <option value="Concise & Direct">Concise & Direct</option>
                    <option value="High-End Luxury">High-End Luxury</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Specific Item Instructions</label>
                  <input
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Include 12 table pedestal centerpieces and arch setup..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => triggerAIDraft(targetVendor, rfpTone, customNotes)}
                  disabled={isDrafting}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center space-x-1 border border-slate-700 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isDrafting ? 'animate-spin' : ''}`} />
                  <span>Regenerate Draft with AI</span>
                </button>
              </div>

              {/* Subject Line */}
              <div>
                <label className="block font-bold text-slate-300 mb-1">Subject Line</label>
                <input
                  type="text"
                  value={draftedSubject}
                  onChange={(e) => setDraftedSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              {/* Email Body */}
              <div>
                <label className="block font-bold text-slate-300 mb-1">Email RFP Content</label>
                {isDrafting ? (
                  <div className="w-full h-48 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 space-x-2">
                    <RefreshCw className="w-5 h-5 animate-spin text-amber-400" />
                    <span>AI is composing your custom RFP email...</span>
                  </div>
                ) : (
                  <textarea
                    rows={10}
                    value={draftedBody}
                    onChange={(e) => setDraftedBody(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 font-mono text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                )}
              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950">
              <span className="text-xs text-slate-400">
                To: <strong className="text-slate-200">{targetVendor.email}</strong>
              </span>

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setIsRfpModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSendRFP}
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry RFP</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add Partner Vendor Modal */}
      {isAddVendorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Add New Partner Vendor</h3>
            <form onSubmit={handleAddVendorSubmit} className="space-y-3 text-xs text-slate-200">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Company / Vendor Name *</label>
                <input
                  type="text"
                  required
                  value={newVendorName}
                  onChange={(e) => setNewVendorName(e.target.value)}
                  placeholder="e.g. Celestial Bloom Floral Studio"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={newVendorCategory}
                  onChange={(e) => setNewVendorCategory(e.target.value as VendorCategory)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={newVendorContact}
                    onChange={(e) => setNewVendorContact(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={newVendorEmail}
                    onChange={(e) => setNewVendorEmail(e.target.value)}
                    placeholder="sarah@bloom.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Specialty & Signature Style</label>
                <input
                  type="text"
                  value={newVendorSpecialty}
                  onChange={(e) => setNewVendorSpecialty(e.target.value)}
                  placeholder="e.g. Hanging florals, organic greenery arches..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddVendorOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                >
                  Save Vendor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Comparison Modal Matrix */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Layers className="w-5 h-5 text-amber-400" />
                <span>Side-by-Side Vendor Proposal Matrix</span>
              </h3>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 rounded-lg bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comparedVendors.map((v) => (
                <div key={v.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{v.category}</span>
                    <span className="text-amber-400 font-bold flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-amber-400" /> {v.rating}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-slate-100 text-base">{v.name}</h4>
                  <div>Price Tier: <span className="font-bold text-emerald-400">{v.priceTier}</span></div>
                  <div>Status: <span className="font-semibold text-amber-300">{v.status}</span></div>
                  <div>Quoted Price: <span className="font-extrabold text-amber-400">${v.quotedPrice ? v.quotedPrice.toLocaleString() : 'N/A'}</span></div>
                  <p className="text-slate-300 italic">"{v.specialty}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
