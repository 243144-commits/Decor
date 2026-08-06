import React from 'react';
import { Palette, Layers, Download, Sparkles, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import { EventProject, AIThemeRecommendation } from '../types';

interface ThemeGalleryProps {
  events: EventProject[];
  onSelectEvent: (event: EventProject) => void;
  onNavigateToStudio: () => void;
}

export const ThemeGallery: React.FC<ThemeGalleryProps> = ({
  events,
  onSelectEvent,
  onNavigateToStudio
}) => {
  const eventsWithThemes = events.filter((e) => e.savedTheme);

  const handleDownloadBlueprint = (theme: AIThemeRecommendation) => {
    const jsonStr = JSON.stringify(theme, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Decor-Blueprint-${theme.themeTitle.replace(/\s+/g, '-')}.json`;
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Palette className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-100">Saved Theme Blueprints Gallery</h1>
          </div>
          <p className="text-sm text-slate-400 max-w-2xl">
            Browse custom AI-generated decor concepts, color palettes, and spatial decor blueprints across your event projects.
          </p>
        </div>

        <button
          onClick={onNavigateToStudio}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New Theme</span>
        </button>
      </div>

      {eventsWithThemes.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <Palette className="w-12 h-12 text-slate-600 mx-auto" />
          <h2 className="text-lg font-bold text-slate-200">No Saved Theme Blueprints Yet</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Use the AI Theme Studio to generate personalized aesthetic themes, color palettes, and decor concepts for your events.
          </p>
          <button
            onClick={onNavigateToStudio}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg cursor-pointer inline-flex items-center space-x-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open AI Theme Studio</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eventsWithThemes.map((ev) => {
            const theme = ev.savedTheme!;
            return (
              <div
                key={ev.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 hover:border-slate-700 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 inline-block mb-1.5">
                      {theme.aestheticCategory}
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-100">{theme.themeTitle}</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Event: <strong className="text-slate-200">{ev.title}</strong></p>
                  </div>

                  <button
                    onClick={() => handleDownloadBlueprint(theme)}
                    className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-amber-400 border border-slate-800 cursor-pointer"
                    title="Export JSON Blueprint"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs italic text-amber-200/80 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                  "{theme.tagline}"
                </p>

                {/* Color Swatches */}
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Color Palette & Material Roles
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {theme.colorPalette.map((c, i) => (
                      <div key={i} className="space-y-1">
                        <div
                          className="w-full h-10 rounded-lg border border-white/10"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="block text-[9px] font-mono text-slate-400 truncate">{c.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decor Concept Summary */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2 text-xs text-slate-300">
                  <div className="font-semibold text-amber-400">Stage Concept:</div>
                  <p className="line-clamp-2 text-slate-400">{theme.decorConcepts.stageBackdrop}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                  <span className="text-xs text-slate-400">
                    Budget: <strong className="text-amber-300">${ev.budget.toLocaleString()}</strong>
                  </span>

                  <button
                    onClick={() => onSelectEvent(ev)}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Event Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
