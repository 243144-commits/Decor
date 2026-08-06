import React, { useState } from 'react';
import { X, Sparkles, Calendar, Users, DollarSign, MapPin } from 'lucide-react';
import { EventProject, EventType, VenueStyle } from '../types';

interface NewEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateEvent: (event: EventProject) => void;
}

export const NewEventModal: React.FC<NewEventModalProps> = ({
  isOpen,
  onClose,
  onCreateEvent
}) => {
  const [title, setTitle] = useState('');
  const [eventType, setEventType] = useState<EventType>('Wedding');
  const [date, setDate] = useState('2027-06-12');
  const [guestCount, setGuestCount] = useState<number>(120);
  const [budget, setBudget] = useState<number>(25000);
  const [location, setLocation] = useState('Chicago, IL');
  const [venueStyle, setVenueStyle] = useState<VenueStyle>('Modern Glasshouse & Garden');
  const [vibeDescription, setVibeDescription] = useState('Sun-drenched botanical romance with champagne gold accents and warm candles');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newEvent: EventProject = {
      id: `evt-${Date.now()}`,
      title: title.trim(),
      eventType,
      date,
      guestCount: Number(guestCount) || 100,
      budget: Number(budget) || 20000,
      location: location.trim() || 'TBD',
      venueStyle,
      vibeDescription: vibeDescription.trim(),
      createdAt: new Date().toISOString().split('T')[0]
    };

    onCreateEvent(newEvent);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Create New Event Project</h2>
              <p className="text-xs text-slate-400">Set up your event scope to unlock AI theme generation & vendor RFPs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-slate-200 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Event Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Maya & Daniel's Tuscan Garden Wedding"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Event Type
              </label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value as EventType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value="Wedding">Wedding</option>
                <option value="Corporate Gala">Corporate Gala</option>
                <option value="Birthday Celebration">Birthday Celebration</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Product Launch">Product Launch</option>
                <option value="Baby Shower">Baby Shower</option>
                <option value="Cocktail Soirée">Cocktail Soirée</option>
                <option value="Private Dinner">Private Dinner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Venue Aesthetic / Style
              </label>
              <select
                value={venueStyle}
                onChange={(e) => setVenueStyle(e.target.value as VenueStyle)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value="Modern Glasshouse & Garden">Modern Glasshouse & Garden</option>
                <option value="Industrial Loft">Industrial Loft</option>
                <option value="Rustic Barn">Rustic Barn</option>
                <option value="Luxury Ballroom">Luxury Ballroom</option>
                <option value="Beachfront Resort">Beachfront Resort</option>
                <option value="Minimalist Art Gallery">Minimalist Art Gallery</option>
                <option value="Historic Estate">Historic Estate</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5 mr-1 text-amber-400" /> Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                <Users className="w-3.5 h-3.5 mr-1 text-amber-400" /> Guest Count
              </label>
              <input
                type="number"
                min="10"
                max="5000"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                <DollarSign className="w-3.5 h-3.5 mr-1 text-amber-400" /> Total Budget ($)
              </label>
              <input
                type="number"
                step="500"
                min="1000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5 mr-1 text-amber-400" /> City / Location
            </label>
            <input
              type="text"
              placeholder="e.g. Chicago, IL or Napa Valley, CA"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Initial Vibe / Atmosphere Vision
            </label>
            <textarea
              rows={2}
              placeholder="Describe desired feel, lighting, color mood, or theme elements..."
              value={vibeDescription}
              onChange={(e) => setVibeDescription(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 cursor-pointer flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create & Open Event</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
