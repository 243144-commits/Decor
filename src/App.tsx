/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AIThemeStudio } from './components/AIThemeStudio';
import { VendorHub } from './components/VendorHub';
import { BudgetAndChecklist } from './components/BudgetAndChecklist';
import { ThemeGallery } from './components/ThemeGallery';
import { AIToolsSuite } from './components/AIToolsSuite';
import { NewEventModal } from './components/NewEventModal';
import { AuthModal } from './components/AuthModal';
import { AIAssistantWidget } from './components/AIAssistantWidget';

import {
  INITIAL_EVENTS,
  INITIAL_VENDORS,
  INITIAL_RFPS,
  INITIAL_CHECKLIST,
  INITIAL_BUDGET,
  DEFAULT_USER
} from './data/mockData';

import {
  EventProject,
  Vendor,
  VendorInquiryRFP,
  ChecklistItem,
  BudgetItem,
  AIThemeRecommendation,
  UserProfile
} from './types';

export default function App() {
  // User profile & auth state
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('decor_user_profile');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Load state from localStorage or initial mock data
  const [events, setEvents] = useState<EventProject[]>(() => {
    const saved = localStorage.getItem('decor_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [activeEventId, setActiveEventId] = useState<string>(() => {
    const savedId = localStorage.getItem('decor_active_event_id');
    return savedId && events.some(e => e.id === savedId) ? savedId : (events[0]?.id || '');
  });

  const [vendors, setVendors] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem('decor_vendors');
    return saved ? JSON.parse(saved) : INITIAL_VENDORS;
  });

  const [rfpHistory, setRfpHistory] = useState<VendorInquiryRFP[]>(() => {
    const saved = localStorage.getItem('decor_rfp_history');
    return saved ? JSON.parse(saved) : INITIAL_RFPS;
  });

  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem('decor_checklist');
    return saved ? JSON.parse(saved) : INITIAL_CHECKLIST;
  });

  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(() => {
    const saved = localStorage.getItem('decor_budget');
    return saved ? JSON.parse(saved) : INITIAL_BUDGET;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'studio' | 'vendors' | 'budget' | 'gallery' | 'aitools'>('dashboard');
  const [isNewEventModalOpen, setIsNewEventModalOpen] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('decor_user_profile', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('decor_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('decor_active_event_id', activeEventId);
  }, [activeEventId]);

  useEffect(() => {
    localStorage.setItem('decor_vendors', JSON.stringify(vendors));
  }, [vendors]);

  useEffect(() => {
    localStorage.setItem('decor_rfp_history', JSON.stringify(rfpHistory));
  }, [rfpHistory]);

  useEffect(() => {
    localStorage.setItem('decor_checklist', JSON.stringify(checklistItems));
  }, [checklistItems]);

  useEffect(() => {
    localStorage.setItem('decor_budget', JSON.stringify(budgetItems));
  }, [budgetItems]);

  const activeEvent = events.find(e => e.id === activeEventId) || events[0] || null;


  // Handlers
  const handleCreateEvent = (newEvent: EventProject) => {
    setEvents([newEvent, ...events]);
    setActiveEventId(newEvent.id);
  };

  const handleSelectEvent = (event: EventProject) => {
    setActiveEventId(event.id);
  };

  const handleSaveThemeToEvent = (eventId: string, theme: AIThemeRecommendation) => {
    setEvents(events.map(ev => {
      if (ev.id === eventId) {
        return { ...ev, savedTheme: theme };
      }
      return ev;
    }));
  };

  const handleAddVendor = (newVendor: Vendor) => {
    setVendors([newVendor, ...vendors]);
  };

  const handleSendRFP = (rfp: VendorInquiryRFP) => {
    setRfpHistory([rfp, ...rfpHistory]);
  };

  const handleUpdateVendorStatus = (vendorId: string, status: Vendor['status'], quotedPrice?: number) => {
    setVendors(vendors.map(v => {
      if (v.id === vendorId) {
        return {
          ...v,
          status,
          quotedPrice: quotedPrice !== undefined ? quotedPrice : v.quotedPrice
        };
      }
      return v;
    }));
  };

  const handleAddBudgetItem = (item: BudgetItem) => {
    setBudgetItems([...budgetItems, item]);
  };

  const handleUpdateBudgetItem = (item: BudgetItem) => {
    setBudgetItems(budgetItems.map(b => b.id === item.id ? item : b));
  };

  const handleDeleteBudgetItem = (id: string) => {
    setBudgetItems(budgetItems.filter(b => b.id !== id));
  };

  const handleAddChecklistItem = (item: ChecklistItem) => {
    setChecklistItems([...checklistItems, item]);
  };

  const handleToggleChecklist = (id: string) => {
    setChecklistItems(checklistItems.map(c => c.id === id ? { ...c, completed: !c.completed } : c));
  };

  const handleDeleteChecklistItem = (id: string) => {
    setChecklistItems(checklistItems.filter(c => c.id !== id));
  };

  const handleNavigateToVendorRFPs = (theme: AIThemeRecommendation) => {
    if (activeEvent) {
      handleSaveThemeToEvent(activeEvent.id, theme);
    }
    setActiveTab('vendors');
  };

  const currentChecklist = checklistItems.filter(c => c.eventId === activeEvent?.id);
  const completedTasksCount = currentChecklist.filter(c => c.completed).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Header Navigation */}
      <Header
        events={events}
        activeEvent={activeEvent}
        onSelectEvent={handleSelectEvent}
        onNewEvent={() => setIsNewEventModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        completedTasksCount={completedTasksCount}
        totalTasksCount={currentChecklist.length}
        vendorCount={vendors.length}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />


      {/* Main Content Body */}
      <main className="pb-16">
        {activeTab === 'dashboard' && (
          <Dashboard
            activeEvent={activeEvent}
            vendors={vendors}
            rfpHistory={rfpHistory}
            checklistItems={checklistItems}
            onNavigateTab={setActiveTab}
            onNewEvent={() => setIsNewEventModalOpen(true)}
            onToggleChecklist={handleToggleChecklist}
            onAddChecklistItem={handleAddChecklistItem}
          />
        )}

        {activeTab === 'studio' && (
          <AIThemeStudio
            activeEvent={activeEvent}
            onSaveThemeToEvent={handleSaveThemeToEvent}
            onNavigateToVendorRFPs={handleNavigateToVendorRFPs}
          />
        )}

        {activeTab === 'vendors' && (
          <VendorHub
            vendors={vendors}
            activeEvent={activeEvent}
            rfpHistory={rfpHistory}
            onAddVendor={handleAddVendor}
            onSendRFP={handleSendRFP}
            onUpdateVendorStatus={handleUpdateVendorStatus}
            savedTheme={activeEvent?.savedTheme}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetAndChecklist
            activeEvent={activeEvent}
            budgetItems={budgetItems}
            checklistItems={checklistItems}
            onAddBudgetItem={handleAddBudgetItem}
            onUpdateBudgetItem={handleUpdateBudgetItem}
            onDeleteBudgetItem={handleDeleteBudgetItem}
            onAddChecklistItem={handleAddChecklistItem}
            onToggleChecklist={handleToggleChecklist}
            onDeleteChecklistItem={handleDeleteChecklistItem}
          />
        )}

        {activeTab === 'gallery' && (
          <ThemeGallery
            events={events}
            onSelectEvent={(ev) => {
              handleSelectEvent(ev);
              setActiveTab('dashboard');
            }}
            onNavigateToStudio={() => setActiveTab('studio')}
          />
        )}

        {activeTab === 'aitools' && (
          <AIToolsSuite
            activeEvent={activeEvent}
            onNavigateTab={setActiveTab}
          />
        )}
      </main>

      {/* New Event Creation Modal */}
      <NewEventModal
        isOpen={isNewEventModalOpen}
        onClose={() => setIsNewEventModalOpen(false)}
        onCreateEvent={handleCreateEvent}
      />

      {/* Account & User Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onUpdateUser={setCurrentUser}
      />

      {/* Interactive AI Decor & Budget Strategist */}
      <AIAssistantWidget
        activeEvent={activeEvent}
        budgetItems={budgetItems}
      />

    </div>
  );
}

