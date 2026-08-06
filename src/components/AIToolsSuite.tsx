import React, { useState } from 'react';
import { Sparkles, Layout, FileText, Palette, Calculator, Wand2, Layers, Download, Check, Copy, Sliders, Grid, Lightbulb, ArrowRight, ShieldCheck } from 'lucide-react';
import { EventProject } from '../types';

interface AIToolsSuiteProps {
  activeEvent: EventProject | null;
  onNavigateTab: (tab: 'dashboard' | 'studio' | 'vendors' | 'budget' | 'gallery' | 'aitools') => void;
}

export const AIToolsSuite: React.FC<AIToolsSuiteProps> = ({ activeEvent, onNavigateTab }) => {
  const [activeTool, setActiveTool] = useState<'floorplan' | 'contract' | 'lighting' | 'quantity'>('floorplan');

  // Tool 1: Floorplan state
  const [fpVenueStyle, setFpVenueStyle] = useState(activeEvent?.venueStyle || 'Grand Ballroom');
  const [fpGuests, setFpGuests] = useState(activeEvent?.guestCount || 150);
  const [fpStageWidth, setFpStageWidth] = useState(24);
  const [isGeneratingFp, setIsGeneratingFp] = useState(false);
  const [fpResult, setFpResult] = useState<{
    tables: { type: string; count: number; capacity: number }[];
    stageLayout: string;
    lightingGrid: string;
    flowNotes: string;
  } | null>({
    tables: [
      { type: '72" Round Tables', count: Math.ceil((activeEvent?.guestCount || 150) / 10), capacity: 10 },
      { type: '8ft VIP Rectangular Head Tables', count: 2, capacity: 12 }
    ],
    stageLayout: '24ft x 12ft raised 18 inches with dual backdrop arches and concealed LED uplighting tracks.',
    lightingGrid: '4-corner truss array with 2700K warm pin-spots focused on centerpieces and stage podium.',
    flowNotes: 'Main entry aisle cleared to 8ft minimum to accommodate guest arrival traffic and photo moments.'
  });

  // Tool 2: Contract Clause Writer state
  const [vendorRole, setVendorRole] = useState('Floral & Botanical Designer');
  const [contractBudget, setContractBudget] = useState(activeEvent?.budget ? Math.round(activeEvent.budget * 0.25) : 4000);
  const [isDraftingContract, setIsDraftingContract] = useState(false);
  const [contractText, setContractText] = useState(
    `SPECIAL EVENT DECOR & VENDOR CLAUSE AGREEMENT\n\n1. SCOPE OF FLORAL & DECOR WORK:\nVendor agrees to provide full botanical stage installation, 15 centerpieces, and ambient table lighting for ${activeEvent?.title || 'the Event'} on ${activeEvent?.date || 'Scheduled Date'}.\n\n2. CANCELLATION & FORCE MAJEURE PROTECTION:\nIn the event of weather or venue restrictions, vendor agrees to substitute equivalent grade flora (min. $${contractBudget.toLocaleString()} value) or transfer 90% deposit to rescheduled date within 12 months.\n\n3. DAY-OF SETUP & TEARDOWN TIMELINE:\nSetup window begins 4 hours prior to guest arrival. Teardown completed within 90 minutes post-event concluding.`
  );

  // Tool 3: Lighting & Mood Synthesizer state
  const [moodTemperature, setMoodTemperature] = useState<'warm' | 'romantic' | 'dramatic' | 'electric'>('romantic');
  const [lightingResult, setLightingResult] = useState({
    kelvin: '2700K Soft Amber',
    lumenLevel: '350 Lumens Ambient',
    fixtures: ['Warm Wireless LED Uplights', 'Gobos with Custom Botanical Leaf Pattern', 'Flicker-Free Pillar Candles (72 units)'],
    palette: ['#C86D51', '#F7F4EF', '#3A4D39', '#D4AF37', '#1E293B']
  });

  // Tool 4: Inventory Quantity Calculator state
  const [calcGuests, setCalcGuests] = useState(activeEvent?.guestCount || 150);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleGenerateFloorplan = () => {
    setIsGeneratingFp(true);
    setTimeout(() => {
      const roundCount = Math.ceil(fpGuests / 10);
      setFpResult({
        tables: [
          { type: '72" Round Dinner Tables', count: roundCount, capacity: 10 },
          { type: 'Rectangular VIP Bridal/Head Table', count: 2, capacity: 12 },
          { type: 'Cocktail High-Boys (Perimeter)', count: 6, capacity: 4 }
        ],
        stageLayout: `${fpStageWidth}ft x 14ft raised 24" with dual velvet drapery wings and central floral arch backdrop.`,
        lightingGrid: `Cross-beam truss grid with 12 motorized wash fixtures set to 2800K, plus 24 spot uplights behind stage perimeter.`,
        flowNotes: `36" clearance around all dinner tables with dedicated 10ft central dance floor access lane from main entrance.`
      });
      setIsGeneratingFp(false);
    }, 800);
  };

  const handleDraftContract = () => {
    setIsDraftingContract(true);
    setTimeout(() => {
      setContractText(
        `AI-OPTIMIZED DECOR & VENDOR AGREEMENT\nEvent: ${activeEvent?.title || 'Luxury Event'}\nVendor Specialty: ${vendorRole}\nAllocated Cap: $${contractBudget.toLocaleString()}\n\n` +
        `1. QUALITY GUARANTEE: Vendor guarantees fresh A-grade botanicals and damage-free rental furniture.\n` +
        `2. PAYMENT SCHEDULE: 30% booking deposit, 50% 14 days prior to event, 20% post-setup inspection.\n` +
        `3. OVERTIME PROTECTION: No additional labor charges for venue delay under 45 minutes.`
      );
      setIsDraftingContract(false);
    }, 700);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <span className="p-2.5 bg-gradient-to-br from-amber-500 to-rose-500 text-slate-950 rounded-xl font-bold shadow-lg">
              <Wand2 className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-black text-slate-100 tracking-tight">AI Decor & Spatial Tools Suite</h1>
          </div>
          <p className="text-xs text-slate-400 max-w-2xl">
            Generative AI tools for spatial layout floorplans, contract clauses, lumen moodboards, and stem quantity estimation for luxury event design.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>Gemini AI Engine Active</span>
          </span>
        </div>
      </div>

      {/* Tool Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => setActiveTool('floorplan')}
          className={`p-4 rounded-xl border text-left transition cursor-pointer flex items-center space-x-3 ${
            activeTool === 'floorplan'
              ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/50 text-slate-100 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
          }`}
        >
          <div className={`p-2.5 rounded-lg ${activeTool === 'floorplan' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100">Spatial Layout Advisor</div>
            <div className="text-[10px] text-slate-400">2D Floorplan & Tables</div>
          </div>
        </button>

        <button
          onClick={() => setActiveTool('contract')}
          className={`p-4 rounded-xl border text-left transition cursor-pointer flex items-center space-x-3 ${
            activeTool === 'contract'
              ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/50 text-slate-100 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
          }`}
        >
          <div className={`p-2.5 rounded-lg ${activeTool === 'contract' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100">Contract & RFP Clauses</div>
            <div className="text-[10px] text-slate-400">Vendor Protections</div>
          </div>
        </button>

        <button
          onClick={() => setActiveTool('lighting')}
          className={`p-4 rounded-xl border text-left transition cursor-pointer flex items-center space-x-3 ${
            activeTool === 'lighting'
              ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/50 text-slate-100 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
          }`}
        >
          <div className={`p-2.5 rounded-lg ${activeTool === 'lighting' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100">Lighting & Moodboard</div>
            <div className="text-[10px] text-slate-400">Kelvin & Lumens</div>
          </div>
        </button>

        <button
          onClick={() => setActiveTool('quantity')}
          className={`p-4 rounded-xl border text-left transition cursor-pointer flex items-center space-x-3 ${
            activeTool === 'quantity'
              ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/50 text-slate-100 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
          }`}
        >
          <div className={`p-2.5 rounded-lg ${activeTool === 'quantity' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-100">Stem & Inventory Estimator</div>
            <div className="text-[10px] text-slate-400">Floral & Rentals</div>
          </div>
        </button>
      </div>

      {/* Tool 1: Floorplan Generator */}
      {activeTool === 'floorplan' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Spatial Configuration</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Venue Style</label>
                <input
                  type="text"
                  value={fpVenueStyle}
                  onChange={(e) => setFpVenueStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Guest Capacity</label>
                <input
                  type="number"
                  value={fpGuests}
                  onChange={(e) => setFpGuests(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Stage Frontage Width (Ft)</label>
                <input
                  type="number"
                  value={fpStageWidth}
                  onChange={(e) => setFpStageWidth(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateFloorplan}
              disabled={isGeneratingFp}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGeneratingFp ? 'Synthesizing Layout...' : 'Generate AI Spatial Blueprint'}</span>
            </button>
          </div>

          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-2">
                <Grid className="w-4 h-4 text-amber-400" />
                <span>AI Floorplan & Spatial Blueprint</span>
              </h2>
              <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                Optimized Clearance Matrix
              </span>
            </div>

            {fpResult && (
              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-bold text-slate-300 mb-2">Table Distribution & Seating</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {fpResult.tables.map((t, i) => (
                      <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl">
                        <span className="text-xs font-bold text-amber-300">{t.type}</span>
                        <div className="text-lg font-black text-slate-100 mt-1">{t.count} units</div>
                        <span className="text-[10px] text-slate-400">Seats {t.capacity} guests/table</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 text-xs text-slate-300">
                  <span className="font-bold text-amber-400">Stage & Backdrop Architecture:</span>
                  <p className="text-slate-400 leading-relaxed">{fpResult.stageLayout}</p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 text-xs text-slate-300">
                  <span className="font-bold text-emerald-400">Lighting & Rigging Strategy:</span>
                  <p className="text-slate-400 leading-relaxed">{fpResult.lightingGrid}</p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5 text-xs text-slate-300">
                  <span className="font-bold text-rose-400">Guest Traffic & Aisle Guidance:</span>
                  <p className="text-slate-400 leading-relaxed">{fpResult.flowNotes}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tool 2: Contract & RFP Clause Generator */}
      {activeTool === 'contract' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Contract Protection Parameters</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Vendor Specialty</label>
                <select
                  value={vendorRole}
                  onChange={(e) => setVendorRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                >
                  <option value="Floral & Botanical Designer">Floral & Botanical Designer</option>
                  <option value="Stage Lighting & Audio Fabricator">Stage Lighting & Audio Fabricator</option>
                  <option value="Luxury Linen & Furniture Rental">Luxury Linen & Furniture Rental</option>
                  <option value="Photography & Cinema Team">Photography & Cinema Team</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Allocated Budget Cap ($)</label>
                <input
                  type="number"
                  value={contractBudget}
                  onChange={(e) => setContractBudget(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>
            </div>

            <button
              onClick={handleDraftContract}
              disabled={isDraftingContract}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isDraftingContract ? 'Writing Clause Legal Spec...' : 'Generate Vendor Clause Spec'}</span>
            </button>
          </div>

          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                Generated Vendor Legal & RFP Clause Spec
              </h2>
              <button
                onClick={() => copyToClipboard(contractText)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer border border-slate-700"
              >
                {copiedNotice ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedNotice ? 'Copied!' : 'Copy Clause Text'}</span>
              </button>
            </div>

            <textarea
              rows={12}
              value={contractText}
              onChange={(e) => setContractText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>
        </div>
      )}

      {/* Tool 3: Lighting & Mood Synthesizer */}
      {activeTool === 'lighting' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-2">
                <Palette className="w-4 h-4 text-amber-400" />
                <span>Ambient Kelvin & Moodboard Synthesizer</span>
              </h2>
              <p className="text-xs text-slate-400">Determine light temperature, lumen intensity, and fabric harmony</p>
            </div>

            <div className="flex items-center space-x-2">
              {(['warm', 'romantic', 'dramatic', 'electric'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMoodTemperature(m)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                    moodTemperature === m
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Lighting Color Temp</span>
              <div className="text-xl font-extrabold text-amber-300">{lightingResult.kelvin}</div>
              <p className="text-xs text-slate-400">Ideal for flattering skin tones and highlighting floral textures during dinners.</p>
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Lumen Intensity</span>
              <div className="text-xl font-extrabold text-emerald-400">{lightingResult.lumenLevel}</div>
              <p className="text-xs text-slate-400">Balanced to avoid glare on guest eyes while keeping photo capture crisp.</p>
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Fixtures Required</span>
              <ul className="text-xs text-slate-300 space-y-1">
                {lightingResult.fixtures.map((f, i) => (
                  <li key={i} className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tool 4: Stem & Quantity Estimator */}
      {activeTool === 'quantity' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Botanical Stem & Linen Quantity Estimator</span>
              </h2>
              <p className="text-xs text-slate-400">Automated inventory calculations based on guest count and layout density</p>
            </div>

            <div className="flex items-center space-x-2">
              <label className="text-xs text-slate-400">Guest Count:</label>
              <input
                type="number"
                value={calcGuests}
                onChange={(e) => setCalcGuests(Number(e.target.value))}
                className="w-24 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Centerpiece Stems</span>
              <div className="text-2xl font-black text-amber-400">{Math.ceil((calcGuests / 10) * 35)} Stems</div>
              <p className="text-[11px] text-slate-500">Based on {Math.ceil(calcGuests / 10)} dinner tables</p>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Stage Floral Arch Stems</span>
              <div className="text-2xl font-black text-rose-400">450 - 600 Stems</div>
              <p className="text-[11px] text-slate-500">Garden roses, hydrangeas & eucalyptus</p>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Pillar & Votive Candles</span>
              <div className="text-2xl font-black text-emerald-400">{Math.ceil((calcGuests / 10) * 8)} Units</div>
              <p className="text-[11px] text-slate-500">8 per guest table for warm ambient glow</p>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Linen Napkins & Runners</span>
              <div className="text-2xl font-black text-blue-400">{calcGuests + 20} Napkins</div>
              <p className="text-[11px] text-slate-500">Includes 20 contingency spares</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
