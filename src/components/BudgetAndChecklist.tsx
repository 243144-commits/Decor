import React, { useState } from 'react';
import { DollarSign, CheckSquare, Plus, Trash2, Check, AlertCircle, TrendingUp, PieChart, BarChart3, Sparkles, X, Scissors, ShieldAlert, Wand2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { BudgetItem, ChecklistItem, EventProject, VendorCategory } from '../types';

interface BudgetAndChecklistProps {
  activeEvent: EventProject | null;
  budgetItems: BudgetItem[];
  checklistItems: ChecklistItem[];
  onAddBudgetItem: (item: BudgetItem) => void;
  onUpdateBudgetItem: (item: BudgetItem) => void;
  onDeleteBudgetItem: (id: string) => void;
  onAddChecklistItem: (item: ChecklistItem) => void;
  onToggleChecklist: (id: string) => void;
  onDeleteChecklistItem: (id: string) => void;
}

const CATEGORIES: (VendorCategory | 'Miscellaneous')[] = [
  'Floral & Botany',
  'Lighting & FX',
  'Stage & Backdrops',
  'Catering & Dining',
  'Furniture & Rentals',
  'Photography & Video',
  'Sound & AV',
  'Venue & Space',
  'Miscellaneous'
];

export const suggestCategoryFromItemName = (name: string): VendorCategory | 'Miscellaneous' => {
  const lower = name.toLowerCase().trim();
  if (!lower) return 'Floral & Botany';

  if (/(flower|floral|rose|bouquet|garland|centerpiece|botanical|stem|arch floral|greenery|peony|hydrangea|orchid|corsage|boutonniere|foliage|wreath)/.test(lower)) {
    return 'Floral & Botany';
  }
  if (/(light|lighting|led|chandelier|pinspot|uplight|projector|gobo|laser|candle|flame|lantern|neon|luminary|strobe|fog|dimmer)/.test(lower)) {
    return 'Lighting & FX';
  }
  if (/(stage|backdrop|arch|podium|riser|drape|drapery|velvet|curtain|banner|structure|scaffolding|truss|wall)/.test(lower)) {
    return 'Stage & Backdrops';
  }
  if (/(catering|food|dinner|buffet|bar|drink|wine|champagne|cake|appetizer|dessert|cocktail|menu|chef|staff|cutlery|glassware|plate|dish)/.test(lower)) {
    return 'Catering & Dining';
  }
  if (/(chair|table|couch|sofa|lounge|linen|napkin|runner|throne|barstool|rug|pillow|chiavari|crossback|furniture|seating|stool)/.test(lower)) {
    return 'Furniture & Rentals';
  }
  if (/(photo|photographer|camera|video|videographer|cinema|drone|booth|photobooth|portrait|album|film|footage)/.test(lower)) {
    return 'Photography & Video';
  }
  if (/(speaker|sound|microphone|mic|dj|audio|band|music|acoustic|amplifier|mixer|subwoofer|pa system|av equipment)/.test(lower)) {
    return 'Sound & AV';
  }
  if (/(venue|hall|ballroom|space|rental fee|location|permit|estate|barn|loft|pavilion|garden fee|site)/.test(lower)) {
    return 'Venue & Space';
  }
  return 'Miscellaneous';
};

export const BudgetAndChecklist: React.FC<BudgetAndChecklistProps> = ({
  activeEvent,
  budgetItems,
  checklistItems,
  onAddBudgetItem,
  onUpdateBudgetItem,
  onDeleteBudgetItem,
  onAddChecklistItem,
  onToggleChecklist,
  onDeleteChecklistItem
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'budget' | 'checklist'>('budget');

  // Budget Add Form State
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false);
  const [isAIOptimizerOpen, setIsAIOptimizerOpen] = useState(false);
  const [bCategory, setBCategory] = useState<VendorCategory | 'Miscellaneous'>('Floral & Botany');
  const [bItemName, setBItemName] = useState('');
  const [bEst, setBEst] = useState(2500);
  const [bAct, setBAct] = useState(2400);

  // AI Auto-Categorization State
  const [aiSuggestedCategory, setAiSuggestedCategory] = useState<VendorCategory | 'Miscellaneous' | null>(null);
  const [isAutoClassifying, setIsAutoClassifying] = useState(false);
  const [autoCatNotification, setAutoCatNotification] = useState<string | null>(null);

  // Checklist Add Form State
  const [isAddChecklistOpen, setIsAddChecklistOpen] = useState(false);
  const [cTitle, setCTitle] = useState('');
  const [cCategory, setCCategory] = useState('General');
  const [cDueDate, setCDueDate] = useState('2027-04-01');

  const filteredBudget = budgetItems.filter(b => b.eventId === (activeEvent?.id || 'evt-1'));
  const filteredChecklist = checklistItems.filter(c => c.eventId === (activeEvent?.id || 'evt-1'));

  const totalBudgetCap = activeEvent?.budget || 30000;
  const totalEstimated = filteredBudget.reduce((sum, item) => sum + item.estimatedCost, 0);
  const totalActual = filteredBudget.reduce((sum, item) => sum + item.actualCost, 0);

  const isOverBudget = totalActual > totalBudgetCap;
  const overBudgetAmount = totalActual - totalBudgetCap;

  const completedChecklistCount = filteredChecklist.filter(c => c.completed).length;

  // Category Breakdown for Bar Chart Visualization
  const categoryChartData = CATEGORIES.map(cat => {
    const items = filteredBudget.filter(b => b.category === cat);
    const estimated = items.reduce((sum, item) => sum + item.estimatedCost, 0);
    const actual = items.reduce((sum, item) => sum + item.actualCost, 0);
    return {
      name: cat,
      Estimated: estimated,
      Actual: actual,
      isCatOver: actual > estimated && estimated > 0
    };
  }).filter(d => d.Estimated > 0 || d.Actual > 0);

  const handleItemNameChange = (val: string) => {
    setBItemName(val);
    if (val.trim().length >= 2) {
      const suggested = suggestCategoryFromItemName(val);
      setAiSuggestedCategory(suggested);
      setBCategory(suggested);
    } else {
      setAiSuggestedCategory(null);
    }
  };

  const handleAutoCategorizeAll = () => {
    setIsAutoClassifying(true);
    let updatedCount = 0;
    filteredBudget.forEach(item => {
      const bestCat = suggestCategoryFromItemName(item.itemName);
      if (bestCat !== item.category) {
        onUpdateBudgetItem({ ...item, category: bestCat });
        updatedCount++;
      }
    });
    setTimeout(() => {
      setIsAutoClassifying(false);
      setAutoCatNotification(
        updatedCount > 0
          ? `✨ AI auto-categorized ${updatedCount} expense item(s) into accurate vendor categories!`
          : `✨ All budget items are already optimally categorized!`
      );
      setTimeout(() => setAutoCatNotification(null), 4000);
    }, 600);
  };

  const handleCreateBudgetItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bItemName.trim()) return;
    const item: BudgetItem = {
      id: `bg-${Date.now()}`,
      eventId: activeEvent?.id || 'evt-1',
      category: bCategory,
      itemName: bItemName.trim(),
      estimatedCost: Number(bEst) || 0,
      actualCost: Number(bAct) || 0,
      status: 'Quoted'
    };
    onAddBudgetItem(item);
    setIsAddBudgetOpen(false);
    setBItemName('');
    setAiSuggestedCategory(null);
  };

  const handleCreateChecklistItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    const item: ChecklistItem = {
      id: `chk-${Date.now()}`,
      eventId: activeEvent?.id || 'evt-1',
      title: cTitle.trim(),
      category: cCategory,
      dueDate: cDueDate,
      completed: false
    };
    onAddChecklistItem(item);
    setIsAddChecklistOpen(false);
    setCTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <DollarSign className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-100">Budget Tracker & Execution Checklist</h1>
          </div>
          <p className="text-sm text-slate-400 max-w-2xl">
            Monitor itemized decor spend vs allocated budget and track execution milestones leading up to the event date.
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab('budget')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'budget'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PieChart className="w-4 h-4" />
            <span>Budget Breakdown</span>
          </button>
          <button
            onClick={() => setActiveSubTab('checklist')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'checklist'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>Event Checklist ({completedChecklistCount}/{filteredChecklist.length})</span>
          </button>
        </div>
      </div>

      {/* Prominent Visual Over-Budget Warning Banner */}
      {isOverBudget && (
        <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border-2 border-rose-500/80 rounded-2xl p-5 shadow-2xl animate-pulse flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl border border-rose-500/40 shrink-0">
              <ShieldAlert className="w-6 h-6 animate-bounce text-rose-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-extrabold text-rose-200 uppercase tracking-wider flex items-center space-x-1">
                  <span>OVER-BUDGET ALERT</span>
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-500 text-slate-950 uppercase tracking-wider">
                  DEFICIT: ${overBudgetAmount.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-rose-200/90 mt-1 max-w-2xl leading-relaxed">
                Total committed actual spend (<strong>${totalActual.toLocaleString()}</strong>) exceeds your allocated budget cap (<strong>${totalBudgetCap.toLocaleString()}</strong>) by <strong className="text-rose-300">${overBudgetAmount.toLocaleString()}</strong>.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAIOptimizerOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2 transition cursor-pointer whitespace-nowrap shrink-0 border border-amber-300/40"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>AI Cost Trim Advisor</span>
          </button>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Event Budget Cap</span>
            <div className="text-2xl font-extrabold text-slate-100 mt-0.5">${totalBudgetCap.toLocaleString()}</div>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className={`rounded-2xl p-5 shadow-xl flex items-center justify-between border transition ${
          isOverBudget
            ? 'bg-rose-950/40 border-rose-500/60 shadow-rose-950/50'
            : 'bg-slate-900 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Committed / Actual Spend</span>
              {isOverBudget && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-500 text-slate-950">
                  OVER LIMIT
                </span>
              )}
            </div>
            <div className={`text-2xl font-extrabold mt-0.5 ${
              isOverBudget ? 'text-rose-400' : 'text-emerald-400'
            }`}>
              ${totalActual.toLocaleString()}
            </div>
            <span className="text-[11px] text-slate-400">Estimated total: ${totalEstimated.toLocaleString()}</span>
          </div>
          <div className={`p-3 rounded-xl border ${
            isOverBudget
              ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}>
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className={`rounded-2xl p-5 shadow-xl flex items-center justify-between border transition ${
          isOverBudget
            ? 'bg-rose-950/40 border-rose-500/60'
            : 'bg-slate-900 border-slate-800'
        }`}>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Budget Remaining</span>
            <div className={`text-2xl font-black mt-0.5 ${
              !isOverBudget ? 'text-slate-100' : 'text-rose-400'
            }`}>
              {(totalBudgetCap - totalActual) >= 0
                ? `$${(totalBudgetCap - totalActual).toLocaleString()}`
                : `-$${overBudgetAmount.toLocaleString()}`}
            </div>
            {isOverBudget && (
              <span className="text-[11px] font-semibold text-rose-300/90 flex items-center mt-0.5">
                🚨 Deficit Exceeded
              </span>
            )}
          </div>
          <div className={`p-3 rounded-xl border ${
            isOverBudget
              ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
              : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
          }`}>
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
      </div>


      {/* Main Content: SubTab 1 - Budget */}
      {activeSubTab === 'budget' && (
        <div className="space-y-6">
          {/* Recharts Bar Chart Visualizing Actual vs Estimated Spend */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                  Category Spending: Estimated vs Actual
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                Event Budget Allocation: <strong className="text-amber-400">${totalBudgetCap.toLocaleString()}</strong>
              </span>
            </div>

            {categoryChartData.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No budget items recorded yet to generate chart analysis.
              </div>
            ) : (
              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={categoryChartData}
                    margin={{ top: 10, right: 20, left: 10, bottom: 25 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                    <XAxis
                      dataKey="name"
                      stroke="#94a3b8"
                      fontSize={11}
                      tickLine={false}
                      interval={0}
                      angle={-15}
                      textAnchor="end"
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={11}
                      tickLine={false}
                      tickFormatter={(value) => `$${value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value}`}
                    />
                    <Tooltip
                      cursor={{ fill: '#1e293b', opacity: 0.4 }}
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#f8fafc',
                        fontSize: '12px',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                    />
                    <Legend
                      verticalAlign="top"
                      align="right"
                      wrapperStyle={{ paddingBottom: '10px', fontSize: '12px' }}
                    />
                    <Bar
                      dataKey="Estimated"
                      fill="#f59e0b"
                      name="Estimated Cost"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="Actual"
                      fill="#10b981"
                      name="Actual / Quoted"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            {autoCatNotification && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between animate-fadeIn">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
                  <span className="font-semibold">{autoCatNotification}</span>
                </div>
                <button
                  onClick={() => setAutoCatNotification(null)}
                  className="text-slate-400 hover:text-slate-100 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                <span>💰 Itemized Decor Expenditures</span>
              </h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleAutoCategorizeAll}
                  disabled={isAutoClassifying}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-semibold text-xs flex items-center space-x-1.5 shadow-sm cursor-pointer disabled:opacity-50 transition"
                  title="Auto-analyze and categorize all budget item descriptions with AI"
                >
                  <Sparkles className={`w-3.5 h-3.5 text-amber-400 ${isAutoClassifying ? 'animate-spin' : ''}`} />
                  <span>{isAutoClassifying ? 'Analyzing Items...' : '✨ AI Auto-Categorize All'}</span>
                </button>
                <button
                  onClick={() => setIsAddBudgetOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Expense Item</span>
                </button>
              </div>
            </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Item Name</th>
                  <th className="py-3 px-4 text-right">Estimated</th>
                  <th className="py-3 px-4 text-right">Actual</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredBudget.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-950/50 transition">
                    <td className="py-3 px-4 font-semibold text-slate-200">{item.category}</td>
                    <td className="py-3 px-4 text-slate-100">{item.itemName}</td>
                    <td className="py-3 px-4 text-right font-mono text-slate-400">${item.estimatedCost.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-amber-300">${item.actualCost.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === 'Paid'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : item.status === 'Booked'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onDeleteBudgetItem(item.id)}
                        className="text-slate-500 hover:text-rose-400 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      )}

      {/* Main Content: SubTab 2 - Checklist */}
      {activeSubTab === 'checklist' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <span>📋 Event Execution & Decor Milestones</span>
            </h2>
            <button
              onClick={() => setIsAddChecklistOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>

          <div className="space-y-2">
            {filteredChecklist.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-4 rounded-xl border transition ${
                  task.completed
                    ? 'bg-slate-950/60 border-slate-800 opacity-70'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onToggleChecklist(task.id)}
                    className={`w-5 h-5 rounded-md flex items-center justify-center transition border cursor-pointer ${
                      task.completed
                        ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                        : 'border-slate-700 hover:border-amber-400'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </button>
                  <div>
                    <span className={`text-xs font-semibold block ${
                      task.completed ? 'line-through text-slate-500' : 'text-slate-100'
                    }`}>
                      {task.title}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Category: {task.category} • Due: {task.dueDate}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteChecklistItem(task.id)}
                  className="text-slate-500 hover:text-rose-400 transition cursor-pointer p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Budget Item Modal */}
      {isAddBudgetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  <Wand2 className="w-4 h-4" />
                </span>
                <h3 className="text-base font-bold text-slate-100">Add Expense Item</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddBudgetOpen(false)}
                className="text-slate-500 hover:text-slate-300 transition p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBudgetItem} className="space-y-3 text-xs text-slate-200">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Item Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stage floral garland, LED Pinspots, Catering buffet..."
                  value={bItemName}
                  onChange={(e) => handleItemNameChange(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>

              {/* AI Auto-Categorization Suggestion Banner */}
              {aiSuggestedCategory && (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-rose-500/10 border border-amber-500/30 text-amber-300 text-xs animate-fadeIn">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 bg-amber-500/20 rounded-md text-amber-400">
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    </span>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">AI Suggested Category</span>
                      <span className="font-bold text-slate-100">{aiSuggestedCategory}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBCategory(aiSuggestedCategory)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer transition ${
                      bCategory === aiSuggestedCategory
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    }`}
                  >
                    {bCategory === aiSuggestedCategory ? 'Applied ✓' : 'Apply Suggestion'}
                  </button>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-slate-400 font-semibold">Category</label>
                  {bItemName.trim().length >= 2 && (
                    <button
                      type="button"
                      onClick={() => setBCategory(suggestCategoryFromItemName(bItemName))}
                      className="text-[10px] font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Auto-Detect Category</span>
                    </button>
                  )}
                </div>
                <select
                  value={bCategory}
                  onChange={(e) => setBCategory(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Estimated Cost ($)</label>
                  <input
                    type="number"
                    value={bEst}
                    onChange={(e) => setBEst(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Actual / Quoted ($)</label>
                  <input
                    type="number"
                    value={bAct}
                    onChange={(e) => setBAct(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddBudgetOpen(false)}
                  className="px-3 py-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Checklist Modal */}
      {isAddChecklistOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-100">Add Checklist Milestone</h3>
            <form onSubmit={handleCreateChecklistItem} className="space-y-3 text-xs text-slate-200">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Approve floral centerpiece sample"
                  value={cTitle}
                  onChange={(e) => setCTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    value={cCategory}
                    onChange={(e) => setCCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={cDueDate}
                    onChange={(e) => setCDueDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddChecklistOpen(false)}
                  className="px-3 py-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Smart Cost Trim Modal */}
      {isAIOptimizerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <Wand2 className="w-5 h-5 animate-pulse" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-slate-100">AI Smart Cost Trim Advisor</h3>
                  <p className="text-xs text-slate-400">Intelligent cost-cutting strategies for {activeEvent?.title || 'your event'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsAIOptimizerOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs text-rose-200 flex items-center justify-between">
              <div>
                <span className="font-bold">Total Budget Cap: ${totalBudgetCap.toLocaleString()}</span>
                <span className="block text-slate-400">Current Actual Spend: ${totalActual.toLocaleString()}</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-rose-500 text-slate-950 font-black text-xs">
                {overBudgetAmount > 0 ? `$${overBudgetAmount.toLocaleString()} Deficit` : 'On Target'}
              </span>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Itemized AI Recommendations to Balance Budget
              </span>

              {filteredBudget.map((item) => {
                const isItemOver = item.actualCost > item.estimatedCost;
                const trimSuggestion = Math.round(item.actualCost * 0.15);

                return (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isItemOver
                        ? 'bg-slate-950 border-rose-500/40'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-200">{item.itemName}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                          {item.category}
                        </span>
                        {isItemOver && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                            +${(item.actualCost - item.estimatedCost).toLocaleString()} over est.
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Est: ${item.estimatedCost.toLocaleString()} • Actual: <strong className="text-amber-300">${item.actualCost.toLocaleString()}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const newActual = Math.max(item.estimatedCost, item.actualCost - trimSuggestion);
                        onUpdateBudgetItem({ ...item, actualCost: newActual });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 border border-amber-500/30 text-[11px] font-bold flex items-center space-x-1 self-start sm:self-center cursor-pointer transition"
                    >
                      <Scissors className="w-3.5 h-3.5 text-amber-400" />
                      <span>Trim -${trimSuggestion.toLocaleString()}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">Clicking trim updates committed expense state immediately.</span>
              <button
                onClick={() => setIsAIOptimizerOpen(false)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md cursor-pointer"
              >
                Done Optimizing
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};
