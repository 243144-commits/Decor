import React, { useState } from 'react';
import { Sparkles, Palette, Layers, Lightbulb, Flower2, Sofa, DoorOpen, Copy, Check, Download, Mail, RefreshCw, CheckCircle2 } from 'lucide-react';
import { EventProject, AIThemeRecommendation, EventType, VenueStyle } from '../types';

interface AIThemeStudioProps {
  activeEvent: EventProject | null;
  onSaveThemeToEvent: (eventId: string, theme: AIThemeRecommendation) => void;
  onNavigateToVendorRFPs: (theme: AIThemeRecommendation) => void;
}

const STYLE_PRESETS = [
  { label: '✨ Midnight Celestial Luxe', vibe: 'Moody dark indigo sky, warm starlight gobos, brushed bronze candleholders, lush velvet accents' },
  { label: '🌿 Sun-Drenched Botanical', vibe: 'Cascading garden roses, organic sage greenery, champagne linens, warm golden light' },
  { label: '🏙️ Cyber-Industrial Gallery', vibe: 'Minimalist neon lines, obsidian geometric staging, concrete textures, sculptural flora' },
  { label: '🍷 Tuscan Sunset Villa', vibe: 'Warm terracotta, olive branches, rustic oak long banquet tables, festoon string lights' },
  { label: '🌊 Riviera Coastal Minimal', vibe: 'Crisp ivory drapes, sea salt blues, rattan lanterns, driftwood and white hydrangea' }
];

export const AIThemeStudio: React.FC<AIThemeStudioProps> = ({
  activeEvent,
  onSaveThemeToEvent,
  onNavigateToVendorRFPs
}) => {
  const [eventType, setEventType] = useState<EventType>(activeEvent?.eventType || 'Wedding');
  const [venueStyle, setVenueStyle] = useState<VenueStyle>(activeEvent?.venueStyle || 'Modern Glasshouse & Garden');
  const [guestCount, setGuestCount] = useState<number>(activeEvent?.guestCount || 120);
  const [budget, setBudget] = useState<number>(activeEvent?.budget || 25000);
  const [vibeDescription, setVibeDescription] = useState<string>(activeEvent?.vibeDescription || 'Romantic, sun-drenched botanical elegance with warm champagne gold accents');
  const [colorPreferences, setColorPreferences] = useState<string>('Champagne gold, sage leaf, ivory, terracotta blush');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [themeResult, setThemeResult] = useState<AIThemeRecommendation | null>(activeEvent?.savedTheme || null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setIsSaved(false);

    try {
      const response = await fetch('/api/ai/generate-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          venueStyle,
          guestCount,
          budget,
          vibeDescription,
          colorPreferences
        })
      });

      const data = await response.json();
      if (data.success && data.theme) {
        const fullTheme: AIThemeRecommendation = {
          id: `thm-${Date.now()}`,
          eventId: activeEvent?.id || 'evt-demo',
          themeTitle: data.theme.themeTitle,
          tagline: data.theme.tagline,
          aestheticCategory: data.theme.aestheticCategory,
          colorPalette: data.theme.colorPalette || [],
          decorConcepts: data.theme.decorConcepts || {
            stageBackdrop: 'Custom backdrop installation',
            tableCenterpieces: 'Luxe floral pedestals',
            lightingStrategy: 'Warm dimmable pin-spotting',
            floralArrangements: 'Organic botanical arrangements',
            furnitureLounge: 'Velvet sofa seating',
            entranceInstallation: 'Welcome arch with candles'
          },
          spatialLayoutNotes: data.theme.spatialLayoutNotes || '',
          dayToNightLightingNotes: data.theme.dayToNightLightingNotes || '',
          budgetAllocation: data.theme.budgetAllocation || [],
          requiredVendorCategories: data.theme.requiredVendorCategories || [],
          moodboardKeywords: data.theme.moodboardKeywords || [],
          visualPromptSpec: data.theme.visualPromptSpec || '',
          createdAt: new Date().toISOString()
        };

        setThemeResult(fullTheme);
      }
    } catch (err) {
      console.error('Failed to generate theme:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const handleSaveToEvent = () => {
    if (activeEvent && themeResult) {
      onSaveThemeToEvent(activeEvent.id, themeResult);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handleExportBlueprint = () => {
    if (!themeResult) return;
    const jsonStr = JSON.stringify(themeResult, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Decor-Blueprint-${themeResult.themeTitle.replace(/\s+/g, '-')}.json`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-gradient-to-tr from-amber-500/20 to-rose-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Sparkles className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-100">AI Theme Synthesis Studio</h1>
          </div>
          <p className="text-sm text-slate-400 max-w-2xl">
            Input event parameters to generate tailored color palettes, decor blueprints, spatial lighting transformations, and itemized budget allocations powered by AI.
          </p>
        </div>

        {activeEvent && (
          <div className="bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 flex items-center space-x-3 text-xs text-slate-300">
            <div>
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Active Scope</span>
              <span className="font-bold text-amber-300">{activeEvent.title}</span>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Budget</span>
              <span className="font-bold text-slate-200">${activeEvent.budget.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Control Panel / Prompt Configuration */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <span>⚙️ Theme Generation Criteria</span>
        </h2>

        {/* Presets */}
        <div>
          <span className="block text-xs text-slate-400 font-medium mb-2">Quick Aesthetic Presets:</span>
          <div className="flex flex-wrap gap-2">
            {STYLE_PRESETS.map((p, i) => (
              <button
                key={i}
                onClick={() => {
                  setVibeDescription(p.vibe);
                }}
                className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 hover:bg-amber-500/10 hover:text-amber-300 border border-slate-700 text-slate-300 transition cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 font-semibold mb-1">Event Type</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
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
            <label className="block text-slate-400 font-semibold mb-1">Venue Style</label>
            <select
              value={venueStyle}
              onChange={(e) => setVenueStyle(e.target.value as VenueStyle)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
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

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Guest Count</label>
            <input
              type="number"
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Decor Budget ($)</label>
            <input
              type="number"
              step="500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 font-semibold mb-1">Vibe & Ambience Vision</label>
            <input
              type="text"
              value={vibeDescription}
              onChange={(e) => setVibeDescription(e.target.value)}
              placeholder="e.g. Celestial midnight indigo with candles and trailing ivy..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Preferred Palette / Notes</label>
            <input
              type="text"
              value={colorPreferences}
              onChange={(e) => setColorPreferences(e.target.value)}
              placeholder="e.g. Gold, emerald green, terracotta, warm ivory..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 text-slate-950 font-extrabold text-sm shadow-xl hover:opacity-95 transition cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Synthesizing Theme with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Generate Tailored AI Theme</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Result View */}
      {themeResult && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8 animate-fadeIn">
          
          {/* Top Title Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {themeResult.aestheticCategory}
                </span>
                <span className="text-xs text-slate-500">
                  Generated {new Date(themeResult.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                {themeResult.themeTitle}
              </h2>
              <p className="text-sm italic text-amber-200/80 mt-1">
                "{themeResult.tagline}"
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleSaveToEvent}
                className={`px-4 py-2 rounded-lg font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer ${
                  isSaved
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                }`}
              >
                {isSaved ? <CheckCircle2 className="w-4 h-4" /> : <Check className="w-4 h-4 text-emerald-400" />}
                <span>{isSaved ? 'Saved to Event!' : 'Save to Active Event'}</span>
              </button>

              <button
                onClick={() => onNavigateToVendorRFPs(themeResult)}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer shadow-md"
              >
                <Mail className="w-4 h-4" />
                <span>Draft Vendor RFPs</span>
              </button>

              <button
                onClick={handleExportBlueprint}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center space-x-1 border border-slate-700 cursor-pointer"
                title="Download JSON Blueprint"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Color Palette Display */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <Palette className="w-4 h-4 text-amber-400" />
              <span>Color Harmony & Material Palette</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {themeResult.colorPalette.map((color, idx) => (
                <div
                  key={idx}
                  onClick={() => copyToClipboard(color.hex)}
                  className="group bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col justify-between hover:border-slate-700 transition cursor-pointer relative overflow-hidden"
                >
                  <div
                    className="w-full h-16 rounded-lg mb-2 border border-white/10 shadow-inner transition-transform group-hover:scale-[1.02]"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-200 truncate">{color.name}</span>
                      {copiedHex === color.hex ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover:opacity-100 transition" />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{color.hex}</span>
                    <p className="text-[10px] text-amber-400/90 mt-1 line-clamp-1">{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Decor Concepts Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <Layers className="w-4 h-4 text-rose-400" />
              <span>Spatial Decor Specifications</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>1. Stage & Backdrop</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.stageBackdrop}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                  <Flower2 className="w-4 h-4" />
                  <span>2. Floral Arrangements</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.floralArrangements}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-rose-400 font-semibold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4" />
                  <span>3. Lighting Architecture</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.lightingStrategy}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-purple-400 font-semibold text-xs uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>4. Table Centerpieces</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.tableCenterpieces}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-wider">
                  <Sofa className="w-4 h-4" />
                  <span>5. Furniture & Lounge</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.furnitureLounge}
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center space-x-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider">
                  <DoorOpen className="w-4 h-4" />
                  <span>6. Entrance Installation</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {themeResult.decorConcepts.entranceInstallation}
                </p>
              </div>

            </div>
          </div>

          {/* Spatial & Day to Night Transformation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                📐 Spatial Flow & Guest Dynamics
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">
                {themeResult.spatialLayoutNotes}
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
                🌙 Day-to-Night Ambient Transformation
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">
                {themeResult.dayToNightLightingNotes}
              </p>
            </div>
          </div>

          {/* AI Recommended Budget Allocation */}
          {themeResult.budgetAllocation && themeResult.budgetAllocation.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  💰 AI Recommended Decor Budget Distribution
                </h3>
                <span className="text-xs text-slate-400 font-medium">
                  Total Decor Budget: <span className="text-amber-300 font-bold">${budget.toLocaleString()}</span>
                </span>
              </div>

              <div className="space-y-3">
                {themeResult.budgetAllocation.map((item, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-200">{item.category}</span>
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-400">{item.percentage}%</span>
                        <span className="font-bold text-amber-400">${item.estimatedAmount.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                    <p className="text-[11px] text-slate-400 italic">
                      💡 {item.recommendations}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Keywords & Visual Spec */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              🏷️ Theme Keywords & Visual Spec
            </span>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {themeResult.moodboardKeywords.map((kw, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-[11px] font-medium border border-slate-700">
                  #{kw}
                </span>
              ))}
            </div>
            <p className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
              "{themeResult.visualPromptSpec}"
            </p>
          </div>

        </div>
      )}
    </div>
  );
};
