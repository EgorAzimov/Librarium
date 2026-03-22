import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Plus, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Scissors, 
  Shield, 
  Zap, 
  Sparkles, 
  BookOpen, 
  History, 
  Bookmark, 
  Languages,
  ExternalLink,
  Eye,
  EyeOff,
  Search,
  LayoutGrid,
  TrendingUp,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Tab {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  preview?: string;
  isLoading: boolean;
}

interface WebAsset {
  id: string;
  title: string;
  url: string;
  type: string;
  createdAt: any;
}

interface LibronBrowserProps {
  projectId: string | null;
  isSplitScreen?: boolean;
  onClose?: () => void;
}

export default function LibronBrowser({ projectId, onClose }: LibronBrowserProps) {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', url: '', title: 'Libron Home', isLoading: false }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [urlInput, setUrlInput] = useState('');
  const [isReaderMode, setIsReaderMode] = useState(false);
  const [isGhostOverlay, setIsGhostOverlay] = useState(false);
  const [aiInsights, setAiInsights] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<{url: string, title: string, time: number}[]>([]);
  const [recentAssets, setRecentAssets] = useState<WebAsset[]>([]);
  const [dailyBriefing, setDailyBriefing] = useState<string | null>(null);
  const [isSplitView, setIsSplitView] = useState(false);
  const [splitTabId, setSplitTabId] = useState<string | null>(null);
  const [isZenMode, setIsZenMode] = useState(false);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const splitTab = tabs.find(t => t.id === splitTabId);

  useEffect(() => {
    if (!projectId) return;
    const q = query(
      collection(db, 'projects', projectId, 'web-assets'),
      orderBy('createdAt', 'desc'),
      limit(6)
    );
    return onSnapshot(q, (snapshot) => {
      setRecentAssets(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WebAsset)));
    });
  }, [projectId]);

  useEffect(() => {
    const fetchBriefing = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Provide a very short, 3-sentence 'Daily Briefing' for a creative writer and researcher today. Focus on one interesting historical fact, one scientific discovery, and one creative prompt.",
          config: { tools: [{ googleSearch: {} }] }
        });
        setDailyBriefing(response.text);
      } catch (e) {
        console.error(e);
      }
    };
    fetchBriefing();
  }, []);

  const handleNavigate = (url: string, targetTabId?: string) => {
    const id = targetTabId || activeTabId;
    if (!url.trim()) {
      setTabs(prev => prev.map(t => t.id === id ? { ...t, url: '', title: 'Libron Home' } : t));
      if (id === activeTabId) setUrlInput('');
      return;
    }

    const isUrl = url.includes('.') && !url.includes(' ');
    const formattedUrl = isUrl 
      ? (url.startsWith('http') ? url : `https://${url}`)
      : `https://www.google.com/search?q=${encodeURIComponent(url)}`;
    
    if (id === activeTabId) setUrlInput(formattedUrl);
    
    setTabs(prev => prev.map(t => 
      t.id === id ? { ...t, url: formattedUrl, title: url, isLoading: true } : t
    ));

    // Simulate loading
    setTimeout(() => {
      setTabs(prev => prev.map(t => 
        t.id === id ? { ...t, isLoading: false, title: url.split('/')[2] || url } : t
      ));
      setHistory(prev => [{ url: formattedUrl, title: url, time: Date.now() }, ...prev].slice(0, 50));
    }, 1500);
  };

  const addTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = { id: newId, url: '', title: 'Новая вкладка', isLoading: false };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
    setUrlInput('');
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) {
      setTabs([{ id: '1', url: '', title: 'Libron Home', isLoading: false }]);
      setActiveTabId('1');
      setUrlInput('');
      return;
    }
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      const lastTab = newTabs[newTabs.length - 1];
      setActiveTabId(lastTab.id);
      setUrlInput(lastTab.url);
    }
    if (splitTabId === id) {
      setIsSplitView(false);
      setSplitTabId(null);
    }
  };

  const toggleSplitView = () => {
    if (isSplitView) {
      setIsSplitView(false);
      setSplitTabId(null);
    } else {
      if (tabs.length > 1) {
        const otherTab = tabs.find(t => t.id !== activeTabId);
        if (otherTab) {
          setSplitTabId(otherTab.id);
          setIsSplitView(true);
        }
      } else {
        // Create a new tab for split view
        const newId = Math.random().toString(36).substr(2, 9);
        const newTab: Tab = { id: newId, url: '', title: 'Libron Home', isLoading: false };
        setTabs([...tabs, newTab]);
        setSplitTabId(newId);
        setIsSplitView(true);
      }
    }
  };

  const handleClip = async () => {
    if (!projectId || !activeTab.url) return;
    try {
      await addDoc(collection(db, 'projects', projectId, 'web-assets'), {
        type: 'link',
        url: activeTab.url,
        title: activeTab.title,
        content: `Захвачено из Libron: ${activeTab.url}`,
        createdAt: serverTimestamp()
      });
      // Use a custom notification instead of alert
      setAiInsights(`Ссылка "${activeTab.title}" успешно сохранена в проект!`);
    } catch (error) {
      console.error('Error clipping:', error);
    }
  };

  const handleAiAction = async (action: 'summarize' | 'fact-check' | 'translate') => {
    if (!activeTab.url) return;
    setIsAiLoading(true);
    try {
      const prompt = action === 'summarize' 
        ? `Summarize the content of this URL: ${activeTab.url}. Provide 5 key points. If you can't access the URL, use your search tool to find information about it.`
        : action === 'fact-check'
        ? `Fact check the main claims of this URL: ${activeTab.url}. Highlight any suspicious information. Use your search tool to verify.`
        : `Translate the main content of this URL to Russian: ${activeTab.url}. If you can't access it, describe what it is in Russian based on search results.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      setAiInsights(response.text);
    } catch (error) {
      console.error('AI Error:', error);
      setAiInsights('Ошибка при обработке запроса ИИ.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const StartPage = () => (
    <div className="h-full w-full bg-[#0a0a0a] overflow-y-auto p-12 custom-scrollbar">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero Search */}
        <div className="text-center space-y-8">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-mono tracking-[0.2em] uppercase"
          >
            <Sparkles size={12} className="animate-pulse" />
            Neural Research Interface
          </motion.div>
          
          <div className="relative inline-block">
            <h1 className="text-8xl font-black tracking-tighter bg-gradient-to-b from-white via-white to-white/20 bg-clip-text text-transparent">
              LIBRON
            </h1>
            <div className="absolute -right-8 -top-2 px-2 py-1 bg-indigo-600 text-[10px] font-bold rounded-md rotate-12 shadow-lg shadow-indigo-500/40">
              PRO
            </div>
          </div>

          <div className="relative max-w-3xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" size={22} />
              <input 
                type="text"
                placeholder="Поиск знаний, идей или URL..."
                onKeyDown={(e) => e.key === 'Enter' && handleNavigate((e.target as HTMLInputElement).value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-xl focus:outline-none focus:border-indigo-500/50 transition-all shadow-2xl placeholder:text-white/10"
              />
            </div>
          </div>
        </div>

        {/* Daily Briefing */}
        {dailyBriefing && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-[32px] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles size={80} />
            </div>
            <div className="relative space-y-4">
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-black uppercase tracking-widest">
                <Zap size={14} /> Ежедневный брифинг
              </div>
              <p className="text-lg text-white/80 leading-relaxed font-serif italic">
                "{dailyBriefing}"
              </p>
            </div>
          </motion.div>
        )}

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Google', url: 'https://www.google.com', icon: Globe, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: BookOpen, color: 'text-white', bg: 'bg-white/10' },
            { name: 'Pinterest', url: 'https://www.pinterest.com', icon: LayoutGrid, color: 'text-red-400', bg: 'bg-red-500/10' },
            { name: 'Scholar', url: 'https://scholar.google.com', icon: GraduationCap, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          ].map((link, i) => (
            <button 
              key={i}
              onClick={() => handleNavigate(link.url)}
              className="p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all flex flex-col items-center gap-4 group relative overflow-hidden"
            >
              <div className={`absolute inset-0 ${link.bg} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className={`p-4 bg-black/40 rounded-2xl ${link.color} group-hover:scale-110 transition-transform relative z-10`}>
                <link.icon size={28} />
              </div>
              <span className="text-sm font-bold relative z-10">{link.name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Recent Clips */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 flex items-center gap-2">
              <Clock size={14} /> Недавние находки
            </h3>
            <div className="space-y-3">
              {recentAssets.length > 0 ? recentAssets.map((asset) => (
                <div key={asset.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate group-hover:text-indigo-400 transition-colors">{asset.title}</p>
                    <p className="text-[10px] text-white/20 truncate font-mono">{asset.url}</p>
                  </div>
                  <button onClick={() => handleNavigate(asset.url)} className="p-2 opacity-0 group-hover:opacity-100 hover:bg-indigo-500 text-white rounded-xl transition-all ml-4">
                    <ArrowRight size={16} />
                  </button>
                </div>
              )) : (
                <div className="p-12 border-2 border-dashed border-white/5 rounded-[32px] text-center text-white/10 text-sm">
                  <Bookmark size={32} className="mx-auto mb-4 opacity-20" />
                  Здесь появятся ваши сохраненные материалы
                </div>
              )}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 flex items-center gap-2">
              <TrendingUp size={14} /> Идеи для исследования
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { topic: 'Архитектура викторианской эпохи', color: 'indigo' },
                { topic: 'Психология антагониста', color: 'rose' },
                { topic: 'Мифология древних славян', color: 'amber' },
                { topic: 'Тренды современной прозы 2026', color: 'emerald' }
              ].map((item, i) => (
                <button 
                  key={i}
                  onClick={() => handleNavigate(item.topic)}
                  className={`p-4 bg-white/5 border border-white/5 rounded-2xl text-left text-sm hover:bg-white/10 transition-all flex items-center justify-between group`}
                >
                  <span className="font-medium group-hover:translate-x-1 transition-transform">{item.topic}</span>
                  <div className={`w-8 h-8 rounded-full bg-${item.color}-500/10 flex items-center justify-center text-${item.color}-400 opacity-0 group-hover:opacity-100 transition-all`}>
                    <Star size={14} fill="currentColor" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`flex flex-col h-full bg-[#0a0a0a] text-white overflow-hidden transition-all duration-500 ${isGhostOverlay ? 'opacity-50' : ''} ${isZenMode ? 'p-0' : ''}`}>
      {/* Browser Header */}
      {!isZenMode && (
        <header className="p-3 bg-[#111] border-b border-white/10 flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button onClick={() => window.history.back()} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronLeft size={20} /></button>
            <button onClick={() => window.history.forward()} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><ChevronRight size={20} /></button>
            <button onClick={() => handleNavigate(activeTab.url)} className="p-2 hover:bg-white/10 rounded-xl transition-colors"><RotateCcw size={20} /></button>
          </div>

          <div className="flex-1 relative flex items-center group">
            <div className="absolute left-4 text-white/20 group-focus-within:text-indigo-400 transition-colors"><Globe size={16} /></div>
            <input 
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNavigate(urlInput)}
              className="w-full bg-black/60 border border-white/10 rounded-2xl py-2 pl-11 pr-24 text-sm focus:outline-none focus:border-indigo-500/50 transition-all font-mono placeholder:text-white/5"
              placeholder="Введите URL или поисковый запрос..."
            />
            <div className="absolute right-3 flex items-center gap-1.5">
              <button 
                onClick={() => setIsReaderMode(!isReaderMode)}
                className={`p-1.5 rounded-lg transition-all ${isReaderMode ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40' : 'hover:bg-white/10 text-white/40'}`}
                title="Режим чтения"
              >
                <BookOpen size={14} />
              </button>
              <button 
                onClick={() => setIsGhostOverlay(!isGhostOverlay)}
                className={`p-1.5 rounded-lg transition-all ${isGhostOverlay ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/40' : 'hover:bg-white/10 text-white/40'}`}
                title="Ghost Overlay"
              >
                {isGhostOverlay ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleSplitView}
              className={`p-2 rounded-xl transition-all ${isSplitView ? 'bg-indigo-500 text-white' : 'hover:bg-white/10 text-white/40'}`}
              title="Разделить экран"
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setIsZenMode(!isZenMode)}
              className="p-2 hover:bg-white/10 text-white/40 rounded-xl transition-all"
              title="Zen Mode"
            >
              <Zap size={20} />
            </button>
            <button 
              onClick={handleClip}
              disabled={!activeTab.url}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-500/20"
            >
              <Scissors size={14} />
              <span>В проект</span>
            </button>
            {onClose && (
              <button onClick={onClose} className="p-2 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors">
                <X size={20} />
              </button>
            )}
          </div>
        </header>
      )}

      {/* Tabs Bar */}
      {!isZenMode && (
        <div className="flex items-center gap-2 p-2 bg-[#0a0a0a] overflow-x-auto no-scrollbar border-b border-white/5">
          {tabs.map(tab => {
            const isActive = activeTabId === tab.id;
            const isSplit = splitTabId === tab.id;
            const tabColors = [
              'from-indigo-500', 'from-rose-500', 'from-amber-500', 'from-emerald-500', 'from-violet-500'
            ];
            const colorIndex = tabs.indexOf(tab) % tabColors.length;
            
            return (
              <motion.div
                key={tab.id}
                layoutId={tab.id}
                onClick={() => { setActiveTabId(tab.id); setUrlInput(tab.url); }}
                className={`flex items-center gap-3 px-4 py-2 rounded-2xl cursor-pointer transition-all min-w-[140px] max-w-[240px] group relative overflow-hidden ${isActive ? 'bg-[#1a1a1a] border border-white/10 shadow-2xl' : isSplit ? 'bg-indigo-500/10 border border-indigo-500/20' : 'hover:bg-white/5'}`}
              >
                {/* Color Accent */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${tabColors[colorIndex]} to-transparent opacity-60`} />
                
                <div className={`w-2 h-2 rounded-full ${tab.isLoading ? 'bg-indigo-500 animate-pulse' : 'bg-white/10'}`} />
                <span className={`text-xs truncate flex-1 font-medium ${isActive ? 'text-white' : 'text-white/40'}`}>{tab.title}</span>
                <button 
                  onClick={(e) => closeTab(tab.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded-lg transition-all"
                >
                  <X size={12} />
                </button>
                
                {isActive && (
                  <motion.div 
                    layoutId="active-tab-glow"
                    className="absolute inset-0 bg-indigo-500/5 pointer-events-none"
                  />
                )}
              </motion.div>
            );
          })}
          <button 
            onClick={addTab}
            className="p-2 hover:bg-white/10 rounded-2xl transition-all text-white/20 hover:text-white"
          >
            <Plus size={20} />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar Tools */}
        {!isZenMode && (
          <aside className="w-14 bg-[#0a0a0a] border-r border-white/5 flex flex-col items-center py-6 gap-8">
            <button 
              onClick={() => handleAiAction('summarize')} 
              disabled={!activeTab.url} 
              className="p-3 hover:bg-indigo-500/20 text-indigo-400 disabled:opacity-10 rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] group" 
              title="Кратко (AI)"
            >
              <Zap size={22} className="group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={() => handleAiAction('fact-check')} 
              disabled={!activeTab.url} 
              className="p-3 hover:bg-amber-500/20 text-amber-400 disabled:opacity-10 rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] group" 
              title="Факт-чекер (AI)"
            >
              <Shield size={22} className="group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={() => handleAiAction('translate')} 
              disabled={!activeTab.url} 
              className="p-3 hover:bg-emerald-500/20 text-emerald-400 disabled:opacity-10 rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] group" 
              title="Перевод (AI)"
            >
              <Languages size={22} className="group-hover:scale-110 transition-transform" />
            </button>
            
            <div className="flex-1 w-full flex flex-col items-center justify-center">
              <div className="w-px h-24 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
            </div>

            <button 
              onClick={() => setShowHistory(!showHistory)} 
              className={`p-3 rounded-2xl transition-all group ${showHistory ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40' : 'hover:bg-white/10 text-white/20'}`}
            >
              <History size={22} className="group-hover:rotate-12 transition-transform" />
            </button>
            <button className="p-3 hover:bg-white/10 text-white/20 rounded-2xl transition-all group">
              <Bookmark size={22} className="group-hover:scale-110 transition-transform" />
            </button>
          </aside>
        )}

        {/* Browser Viewport(s) */}
        <main className="flex-1 bg-white relative overflow-hidden flex">
          {/* Main Viewport */}
          <div className={`flex-1 flex flex-col relative ${isSplitView ? 'border-r border-gray-200' : ''}`}>
            {!activeTab.url ? (
              <StartPage />
            ) : activeTab.isLoading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] z-10">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 border-4 border-indigo-500/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Globe className="text-indigo-500 animate-pulse" size={40} />
                  </div>
                </div>
                <p className="mt-8 text-white/20 font-mono text-[10px] tracking-[0.3em] uppercase">Neural Link Establishing...</p>
              </div>
            ) : (
              <div className="h-full w-full bg-white flex flex-col">
                <div className="flex-1 overflow-auto p-12 text-black custom-scrollbar bg-[#fafafa]">
                  {isReaderMode ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto space-y-10">
                      <h1 className="text-5xl font-serif font-black leading-tight tracking-tight text-gray-900">{activeTab.title}</h1>
                      <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-6">
                        <span className="flex items-center gap-2"><Clock size={14} /> {new Date().toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-2"><BookOpen size={14} /> 5 мин чтения</span>
                      </div>
                      <div className="prose prose-xl max-w-none font-serif leading-relaxed text-gray-800 space-y-8">
                        <p className="first-letter:text-7xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-indigo-600">
                          Это интеллектуальная симуляция режима чтения Libron. В реальном приложении здесь будет очищенный контент страницы.
                        </p>
                        <img src={`https://picsum.photos/seed/${activeTab.title}/1200/600`} className="rounded-[32px] shadow-2xl" referrerPolicy="no-referrer" alt="Content" />
                        <p>Браузер Libron автоматически фильтрует отвлекающие факторы, создавая идеальное пространство для работы.</p>
                      </div>
                    </motion.div>
                  ) : (
                    <iframe src={activeTab.url.includes('google.com') ? activeTab.url : undefined} className="w-full h-full border-none rounded-2xl shadow-inner" title="Libron Viewport" />
                  )}
                  
                  {!activeTab.url.includes('google.com') && !isReaderMode && (
                    <div className="h-full flex flex-col items-center justify-center text-center p-12">
                      <div className="p-12 bg-white rounded-[48px] shadow-[0_40px_80px_rgba(0,0,0,0.08)] border border-gray-100 max-w-xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                        <div className="w-24 h-24 bg-indigo-50 rounded-[32px] flex items-center justify-center text-indigo-600 mx-auto mb-8 shadow-inner"><Shield size={48} /></div>
                        <h3 className="text-3xl font-black mb-4 tracking-tight text-gray-900">Защищенный Sandbox</h3>
                        <p className="text-gray-500 text-base mb-10 leading-relaxed">Сайт <strong>{activeTab.url}</strong> ограничивает встраивание.</p>
                        <div className="grid grid-cols-1 gap-4">
                          <button onClick={() => setIsReaderMode(true)} className="flex items-center justify-center gap-4 py-5 bg-indigo-600 text-white rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-500/40 group"><BookOpen size={20} /> Активировать Режим чтения</button>
                          <a href={activeTab.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-4 py-5 bg-white border-2 border-gray-100 text-gray-700 rounded-3xl font-black uppercase tracking-widest text-xs hover:border-indigo-500/40 hover:text-indigo-600 transition-all group">Открыть в новом окне <ExternalLink size={20} /></a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Split Viewport */}
          {isSplitView && splitTab && (
            <div className="flex-1 flex flex-col relative bg-white border-l border-gray-200">
              <div className="p-2 bg-gray-50 border-b flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">{splitTab.title}</span>
                <button onClick={() => setIsSplitView(false)} className="p-1 hover:bg-gray-200 rounded-md text-gray-400"><X size={14} /></button>
              </div>
              <div className="flex-1 overflow-auto">
                {!splitTab.url ? (
                  <div className="h-full flex items-center justify-center bg-gray-50 text-gray-300"><Search size={48} className="opacity-20" /></div>
                ) : (
                  <iframe src={splitTab.url.includes('google.com') ? splitTab.url : undefined} className="w-full h-full border-none" title="Split Viewport" />
                )}
              </div>
            </div>
          )}

          {/* AI Insights Overlay */}
          <AnimatePresence>
            {aiInsights && (
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="absolute top-0 right-0 w-80 h-full bg-[#1a1a1a]/95 backdrop-blur-xl border-l border-white/10 z-20 flex flex-col shadow-2xl"
              >
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-indigo-600/10">
                  <div className="flex items-center gap-2 text-indigo-400 font-bold">
                    <Sparkles size={18} />
                    <span>Libron AI</span>
                  </div>
                  <button onClick={() => setAiInsights(null)} className="p-1 hover:bg-white/10 rounded-lg transition-all">
                    <X size={18} />
                  </button>
                </div>
                <div className="flex-1 overflow-auto p-6 space-y-4">
                  <div className="prose prose-invert prose-sm">
                    {aiInsights.split('\n').map((line, i) => (
                      <p key={i} className="text-white/80 leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
                <div className="p-4 border-t border-white/10 bg-black/20">
                  <button 
                    onClick={handleClip}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Scissors size={14} />
                    Сохранить сводку в проект
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI Loading Overlay */}
          {isAiLoading && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-30 flex items-center justify-center">
              <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-4 shadow-2xl">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                      className="w-3 h-3 bg-indigo-500 rounded-full"
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">AI Thinking...</span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* History Drawer */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="bg-[#111] border-t border-white/10 overflow-hidden"
          >
            <div className="p-4 max-h-60 overflow-auto">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-white/40">История посещений</h4>
                <button onClick={() => setHistory([])} className="text-[10px] text-red-400 hover:underline">Очистить</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {history.map((item, i) => (
                  <div 
                    key={i} 
                    onClick={() => handleNavigate(item.url)}
                    className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group"
                  >
                    <p className="text-sm font-bold truncate group-hover:text-indigo-400">{item.title}</p>
                    <p className="text-[10px] text-white/20 truncate">{item.url}</p>
                    <p className="text-[9px] text-white/10 mt-1">{new Date(item.time).toLocaleTimeString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Status Bar */}
      <footer className="px-4 py-1.5 bg-[#111] border-t border-white/5 flex items-center justify-between text-[10px] text-white/20 font-mono">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span>Secure Sandbox Active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield size={10} />
            <span>Ad-Block Extreme: ON</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>RAM: 124MB</span>
          <span>GPU Rendering</span>
        </div>
      </footer>
    </div>
  );
}

function GraduationCap(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}
