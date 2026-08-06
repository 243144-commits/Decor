import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, DollarSign, Palette, FileText, ArrowRight, Lightbulb } from 'lucide-react';
import { EventProject, BudgetItem } from '../types';

interface AIAssistantWidgetProps {
  activeEvent: EventProject | null;
  budgetItems: BudgetItem[];
  onApplyBudgetTrim?: (suggestedCategory: string, amountToTrim: number) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actionType?: 'budget_trim' | 'theme_tip' | 'vendor_tip';
}

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({
  activeEvent,
  budgetItems
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I'm your AI Decor & Budget Strategist. I can help you trim event expenses, optimize color swatches, write vendor proposals, or analyze spatial floor layouts for "${activeEvent?.title || 'your event'}". What would you like assistance with?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isGenerating) return;

    const userText = inputMessage;
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsGenerating(true);

    setTimeout(() => {
      let aiResponseText = '';
      const lower = userText.toLowerCase();

      if (lower.includes('budget') || lower.includes('cost') || lower.includes('expensive') || lower.includes('trim') || lower.includes('save')) {
        const totalActual = budgetItems.filter(b => b.eventId === activeEvent?.id).reduce((s, i) => s + i.actualCost, 0);
        const eventBudget = activeEvent?.budget || 10000;
        const overAmt = totalActual - eventBudget;

        if (overAmt > 0) {
          aiResponseText = `🚨 **Budget Optimization Strategy**: You are currently **$${overAmt.toLocaleString()} over budget** for ${activeEvent?.title}.\n\n💡 **3 Actionable Cost Trimming Tips**:\n1. **Floral & Botany**: Replace high-maintenance imported stems with local seasonal blooms & greenery runners (-$750).\n2. **Lighting & FX**: Shift from full truss lighting to dimmable 2700K warm uplighting + Edison string canopies (-$400).\n3. **Linens & Rentals**: Use textured slub-cotton napkins with gold cutlery instead of full custom velvet drapes (-$350).`;
        } else {
          aiResponseText = `✨ **Budget Status**: Great news! Your current actual spend ($${totalActual.toLocaleString()}) is well within your $${eventBudget.toLocaleString()} limit!\n\n💡 **Pro Tip**: Reserve the remaining $${(eventBudget - totalActual).toLocaleString()} as a contingency fund for late guest count changes or custom day-of signage rentals.`;
        }
      } else if (lower.includes('theme') || lower.includes('color') || lower.includes('palette') || lower.includes('decor')) {
        aiResponseText = `🎨 **Decor Design Recommendation** for ${activeEvent?.title || 'your event'}:\n- **Primary Accent**: Warm Terracotta (#C86D51) paired with Champagne Alabaster (#F7F4EF).\n- **Focal Backdrop**: 14ft geometric acrylic arches with cascading foliage & warm 2700K pin-spots.\n- **Day-to-Night Shift**: Soft ambient natural glow during ceremony transitioning to moody warm candlelight at reception.`;
      } else if (lower.includes('vendor') || lower.includes('rfp') || lower.includes('quote')) {
        aiResponseText = `✉️ **Vendor Negotiation Tip**:\nWhen requesting quotes from florists or stage fabricators, include your exact budget ceiling and ask for itemized options. Requesting a "tiered design proposal" (Essential vs Premium package) lets you adjust components without losing visual impact.`;
      } else {
        aiResponseText = `I've analyzed your event setup for "${activeEvent?.title || 'Event'}". As your AI Decor Strategist, I recommend matching your spatial lighting to the venue style (${activeEvent?.venueStyle || 'Luxury Ballroom'}). Would you like me to suggest specific vendor contract terms, decor color swatches, or cost-cutting adjustments?`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiResponseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsGenerating(false);
    }, 1000);
  };

  const handleQuickPrompt = (promptText: string) => {
    setInputMessage(promptText);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-slate-950 font-bold shadow-2xl shadow-amber-500/30 flex items-center space-x-2 transition-all transform hover:scale-105 cursor-pointer border border-amber-400/30"
        title="Open AI Decor & Budget Strategist"
      >
        <Sparkles className="w-5 h-5 animate-pulse text-slate-950" />
        <span className="text-xs tracking-wide font-extrabold hidden sm:inline">AI Decor Assistant</span>
      </button>

      {/* Drawer / Popup */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px] animate-fadeIn">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-100 flex items-center space-x-1.5">
                  <span>AI Decor & Budget Strategist</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </h3>
                <p className="text-[10px] text-slate-400">Powered by Gemini AI Engine</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Action Chips */}
          <div className="p-2.5 bg-slate-950/80 border-b border-slate-800/80 flex items-center space-x-1.5 overflow-x-auto text-[11px] scrollbar-none">
            <button
              onClick={() => handleQuickPrompt("How to trim budget by 15%?")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 whitespace-nowrap border border-slate-700 cursor-pointer flex items-center space-x-1"
            >
              <DollarSign className="w-3 h-3 text-amber-400" />
              <span>Trim Budget</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("Suggest color palette & floral decor")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 whitespace-nowrap border border-slate-700 cursor-pointer flex items-center space-x-1"
            >
              <Palette className="w-3 h-3 text-rose-400" />
              <span>Color Tips</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("How to negotiate with vendors?")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 whitespace-nowrap border border-slate-700 cursor-pointer flex items-center space-x-1"
            >
              <Lightbulb className="w-3 h-3 text-amber-400" />
              <span>Vendor Advice</span>
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-950/40">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-slate-950 font-medium rounded-br-none shadow-md'
                      : 'bg-slate-800 border border-slate-700/80 text-slate-200 rounded-bl-none shadow-md whitespace-pre-line'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {isGenerating && (
              <div className="flex items-center space-x-2 text-xs text-amber-400 animate-pulse bg-slate-800/60 p-2.5 rounded-xl border border-slate-800 w-max">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>AI is analyzing decor concepts & budget parameters...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask AI for budget tips, decor ideas..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isGenerating}
              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
