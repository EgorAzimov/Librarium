import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, addDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { Chapter, Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Maximize2, 
  Minimize2, 
  Plus, 
  GripVertical, 
  Layout,
  Users,
  Map,
  Calendar,
  StickyNote,
  Trophy,
  Timer,
  Command,
  Sparkles,
  Palette,
  FileText,
  Layers,
  Compass,
  Globe
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import CanvasEditor from './CanvasEditor';
import AtmosphericResonance from './AtmosphericResonance';
import CommandPalette from './CommandPalette';
import { themes } from '../constants';
import StoryBranches from './StoryBranches';
import StoryGraph from './StoryGraph';
import WorldMap from './WorldMap';
import LibronBrowser from './LibronBrowser';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface EditorProps {
  projectId: string | null;
}

export default function Editor({ projectId }: EditorProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [wordCount, setWordCount] = useState(0);
  const [isZenMode, setIsZenMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'text' | 'bible' | 'stats' | 'branches' | 'graph' | 'map'>('text');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeThemeId, setActiveThemeId] = useState(themes[0].id);
  const [isSmartSwitchEnabled, setIsSmartSwitchEnabled] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(0);
  const [isLibronOpen, setIsLibronOpen] = useState(false);

  // Smart Switch Logic: Detect genre from text keywords
  useEffect(() => {
    if (!isSmartSwitchEnabled || !activeChapter?.content) return;

    const keywords: Record<string, string[]> = {
      'Sci-Fi': ['космос', 'звезды', 'робот', 'технология', 'корабль', 'планета'],
      'Fantasy': ['магия', 'дракон', 'меч', 'эльф', 'заклинание', 'король'],
      'Horror': ['кровь', 'тьма', 'страх', 'призрак', 'смерть', 'ужас'],
      'Romance': ['любовь', 'сердце', 'поцелуй', 'нежность', 'свидание'],
      'Cyberpunk': ['неон', 'сеть', 'хакер', 'имплант', 'кибер'],
    };

    const text = activeChapter.content.toLowerCase();
    for (const [genre, words] of Object.entries(keywords)) {
      if (words.some(word => text.includes(word))) {
        const matchingTheme = themes.find(t => t.genre === genre);
        if (matchingTheme && matchingTheme.id !== activeThemeId) {
          // Use setTimeout to avoid cascading render warning
          const timer = setTimeout(() => setActiveThemeId(matchingTheme.id), 0);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [activeChapter?.content, isSmartSwitchEnabled, activeThemeId]);
  const [paperTexture, setPaperTexture] = useState<'white' | 'sepia' | 'dark'>('white');
  const [showUI, setShowUI] = useState(true);
  
  const typingTimeout = useRef<any>(null);
  const lastTypingTime = useRef<number>(0);

  useEffect(() => {
    if (!projectId) return;

    const projUnsubscribe = onSnapshot(doc(db, 'projects', projectId), (doc) => {
      setProject({ id: doc.id, ...doc.data() } as Project);
    });

    const chaptersQuery = query(collection(db, 'projects', projectId, 'chapters'), orderBy('order'));
    const chaptersUnsubscribe = onSnapshot(chaptersQuery, (snapshot) => {
      const chaps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Chapter));
      setChapters(chaps);
      setActiveChapter(prev => {
        if (!prev && chaps.length > 0) return chaps[0];
        return prev;
      });
    });

    return () => {
      projUnsubscribe();
      chaptersUnsubscribe();
    };
  }, [projectId]);

  const handleTyping = useCallback(() => {
    // Start audio context on user interaction
    if (Tone.context.state !== 'running') {
      Tone.start().catch(e => console.error('Tone.js start error:', e));
    }

    const now = Date.now();
    if (lastTypingTime.current > 0) {
      const delta = now - lastTypingTime.current;
      const speed = Math.max(0, Math.min(1, 1000 / delta));
      setTypingSpeed(speed);
    }
    lastTypingTime.current = now;

    if (isZenMode) setShowUI(false);
    
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      setTypingSpeed(0);
      setShowUI(true);
    }, 2000);
  }, [isZenMode]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientX < 50 || e.clientX > window.innerWidth - 50 || e.clientY < 50 || e.clientY > window.innerHeight - 50) {
        setShowUI(true);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleAddChapter = async () => {
    if (!projectId) return;
    const newOrder = chapters.length > 0 ? chapters[chapters.length - 1].order + 1 : 1;
    await addDoc(collection(db, 'projects', projectId, 'chapters'), {
      projectId,
      title: `Глава ${newOrder}`,
      content: '',
      order: newOrder,
      type: 'chapter',
      status: 'draft',
      createdAt: serverTimestamp()
    });
  };

  const handleCommand = (id: string) => {
    if (id === 'open-palette') setIsPaletteOpen(true);
    if (id === 'new-chapter') handleAddChapter();
    if (id === 'story-branches') setActiveTab('branches');
    if (id === 'story-graph') setActiveTab('graph');
    // Add more command handlers
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект для начала работы</div>;

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      <AtmosphericResonance activeThemeId={activeThemeId} typingSpeed={typingSpeed} />
      
      <CommandPalette 
        isOpen={isPaletteOpen} 
        onClose={() => setIsPaletteOpen(false)} 
        onCommand={handleCommand}
        isZenMode={isZenMode}
        toggleZenMode={() => setIsZenMode(!isZenMode)}
        activeThemeId={activeThemeId}
        setActiveThemeId={setActiveThemeId}
        isSmartSwitchEnabled={isSmartSwitchEnabled}
        setIsSmartSwitchEnabled={setIsSmartSwitchEnabled}
      />

      {/* Header - Invisible UI */}
      <header className={cn(
        "h-16 glass border-b border-white/10 flex items-center justify-between px-8 shrink-0 z-50 invisible-ui",
        showUI ? 'invisible-ui-visible' : 'invisible-ui-hidden'
      )}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-[#5A5A40] p-2 rounded-xl text-white shadow-lg">
              <Layout size={20} />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">{project?.title}</h2>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">{activeChapter?.title || 'Без названия'}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-black/5 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('text')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                activeTab === 'text' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              Текст
            </button>
            <button 
              onClick={() => setActiveTab('branches')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1",
                activeTab === 'branches' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <Layers size={12} />
              Ветви
            </button>
            <button 
              onClick={() => setActiveTab('graph')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1",
                activeTab === 'graph' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <Map size={12} />
              Граф
            </button>
            <button 
              onClick={() => setActiveTab('map')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1",
                activeTab === 'map' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <Compass size={12} />
              Карта
            </button>
            <button 
              onClick={() => setActiveTab('bible')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                activeTab === 'bible' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              Библия
            </button>
            <button 
              onClick={() => setActiveTab('stats')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                activeTab === 'stats' ? 'bg-white text-[#5A5A40] shadow-sm' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              Статистика
            </button>
          </div>

          <div className="h-6 w-px bg-white/10 mx-2" />
          
          <button 
            onClick={() => setIsPaletteOpen(true)}
            className="p-2 text-gray-400 hover:text-[#5A5A40] hover:bg-white/50 rounded-xl transition-all"
            title="Командная строка (Ctrl+K)"
          >
            <Command size={18} />
          </button>
          
          <button 
            onClick={() => setIsZenMode(!isZenMode)}
            className={cn(
              "p-2 rounded-xl transition-all",
              isZenMode ? 'text-[#5A5A40] bg-white/50' : 'text-gray-400 hover:text-[#5A5A40]'
            )}
            title="Zen-режим"
          >
            {isZenMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          <button 
            onClick={() => setIsLibronOpen(!isLibronOpen)}
            className={cn(
              "p-2 rounded-xl transition-all",
              isLibronOpen ? 'text-indigo-600 bg-indigo-50' : 'text-gray-400 hover:text-indigo-600'
            )}
            title="Браузер Libron (Split-Screen)"
          >
            <Globe size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar - Invisible UI */}
        <aside className={cn(
          "w-72 glass border-r border-white/10 overflow-y-auto p-6 shrink-0 z-40 invisible-ui",
          showUI && !isZenMode && activeTab === 'text' ? 'invisible-ui-visible' : 'invisible-ui-hidden hidden'
        )}>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Главы</h3>
            <button onClick={handleAddChapter} className="p-1.5 bg-[#5A5A40]/10 text-[#5A5A40] rounded-lg hover:bg-[#5A5A40] hover:text-white transition-all">
              <Plus size={14} />
            </button>
          </div>
          
          <div className="space-y-2">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setActiveChapter(ch)}
                className={cn(
                  "w-full group flex items-center gap-3 p-3 rounded-2xl transition-all text-left",
                  activeChapter?.id === ch.id ? 'bg-white shadow-md text-[#5A5A40]' : 'text-gray-500 hover:bg-white/50'
                )}
              >
                <GripVertical size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-all" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{ch.title}</p>
                  <p className="text-[10px] opacity-50 italic">{ch.status}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Editor Area */}
        <main className="flex-1 overflow-hidden relative flex flex-col">
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {activeTab === 'branches' ? (
              <StoryBranches currentContent={activeChapter?.content} />
            ) : activeTab === 'graph' ? (
              <StoryGraph />
            ) : activeTab === 'map' ? (
              <WorldMap />
            ) : (
              <div className={cn(
                "mx-auto min-h-full py-20 px-12 transition-all duration-1000",
                isZenMode ? 'max-w-5xl' : 'max-w-4xl'
              )}>
                {activeTab === 'text' ? (
                  activeChapter ? (
                    <div className="space-y-12">
                      <input 
                        type="text"
                        value={activeChapter.title}
                        onChange={(e) => {
                          const newTitle = e.target.value;
                          setActiveChapter({ ...activeChapter, title: newTitle });
                          updateDoc(doc(db, 'projects', projectId!, 'chapters', activeChapter.id), { title: newTitle });
                        }}
                        className={cn(
                          "w-full bg-transparent border-none font-serif font-bold focus:ring-0 p-0",
                          isZenMode ? "text-5xl" : "text-4xl"
                        )}
                        placeholder="Заголовок главы..."
                      />
                      <CanvasEditor 
                        projectId={projectId} 
                        chapterId={activeChapter.id} 
                        onWordCountChange={setWordCount}
                        isZenMode={isZenMode}
                        onTyping={handleTyping}
                        paperTexture={paperTexture}
                      />
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-300 italic">
                      <FileText size={64} className="mb-4 opacity-20" />
                      <p>Выберите главу для начала работы</p>
                    </div>
                  )
                ) : activeTab === 'bible' ? (
                  <WorldBible />
                ) : (
                  <ProductivityLab wordCount={wordCount} />
                )}
              </div>
            )}
          </div>

          {/* Bottom Bar - Invisible UI */}
          <footer className={cn(
            "h-10 glass border-t border-white/10 flex items-center justify-between px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 z-50 invisible-ui",
            showUI && activeTab === 'text' ? 'invisible-ui-visible' : 'invisible-ui-hidden hidden'
          )}>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <FileText size={12} />
                <span>{wordCount} слов</span>
              </div>
              <div className="flex items-center gap-2">
                <Timer size={12} />
                <span>{Math.round(wordCount / 200)} мин. чтения</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Palette size={12} />
                <select 
                  value={activeThemeId} 
                  onChange={(e) => setActiveThemeId(e.target.value)}
                  className="bg-transparent border-none p-0 text-[10px] font-black uppercase tracking-widest focus:ring-0 cursor-pointer"
                >
                  {themes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div className="h-4 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full", typingSpeed > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300')} />
                <span>{typingSpeed > 0 ? 'Синхронизация...' : 'Сохранено'}</span>
              </div>
            </div>
          </footer>
        </main>

        {/* Right Sidebar - Context Aware - Invisible UI */}
        <aside className={cn(
          "w-80 glass border-l border-white/10 overflow-y-auto p-6 shrink-0 z-40 invisible-ui",
          showUI && !isZenMode && activeTab === 'text' && !isLibronOpen ? 'invisible-ui-visible' : 'invisible-ui-hidden hidden'
        )}>
          <div className="space-y-8">
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Настройки контекста</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white/50 rounded-2xl border border-white/20">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Текстура бумаги</p>
                  <div className="flex gap-2">
                    {(['white', 'sepia', 'dark'] as const).map(t => (
                      <button 
                        key={t}
                        onClick={() => setPaperTexture(t)}
                        className={cn(
                          "flex-1 h-8 rounded-lg border-2 transition-all",
                          paperTexture === t ? 'border-[#5A5A40]' : 'border-transparent'
                        )}
                        style={{ backgroundColor: t === 'white' ? '#fbfbfb' : t === 'sepia' ? '#f4ecd8' : '#1a1a1a' }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="p-4 bg-white/50 rounded-2xl border border-white/20">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Шрифт</p>
                  <select className="w-full bg-transparent border-none p-0 text-sm font-bold focus:ring-0">
                    <option>Playfair Display</option>
                    <option>Inter</option>
                    <option>JetBrains Mono</option>
                  </select>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">Достижения</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 bg-white/50 rounded-2xl border border-white/20 flex flex-col items-center text-center">
                  <Trophy size={20} className="text-amber-500 mb-2" />
                  <p className="text-[10px] font-bold">Первая тысяча</p>
                </div>
                <div className="p-4 bg-white/50 rounded-2xl border border-white/20 flex flex-col items-center text-center opacity-30">
                  <Sparkles size={20} className="text-indigo-500 mb-2" />
                  <p className="text-[10px] font-bold">Мастер слова</p>
                </div>
              </div>
            </section>
          </div>
        </aside>

        {/* Libron Browser Split-Screen */}
        <AnimatePresence>
          {isLibronOpen && (
            <motion.aside 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="w-[40%] border-l border-white/10 shrink-0 z-50 shadow-2xl"
            >
              <LibronBrowser 
                projectId={projectId} 
                isSplitScreen={true} 
                onClose={() => setIsLibronOpen(false)} 
              />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function WorldBible() {
  const sections = [
    { id: 'chars', label: 'Персонажи', icon: Users },
    { id: 'locs', label: 'Локации', icon: Map },
    { id: 'time', label: 'Таймлайн', icon: Calendar },
    { id: 'notes', label: 'Заметки', icon: StickyNote },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-4 gap-6">
        {sections.map(s => (
          <button key={s.id} className="bg-white p-8 rounded-[40px] border border-white/20 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center">
            <div className="bg-[#5A5A40]/5 p-4 rounded-2xl text-[#5A5A40] group-hover:bg-[#5A5A40] group-hover:text-white transition-all mb-4">
              <s.icon size={24} />
            </div>
            <span className="font-bold text-sm tracking-tight">{s.label}</span>
          </button>
        ))}
      </div>
      
      <div className="bg-white/50 backdrop-blur-md p-12 rounded-[48px] border border-white/20 text-center italic text-gray-400">
        Выберите категорию для просмотра деталей вселенной
      </div>
    </div>
  );
}

function ProductivityLab({ wordCount }: { wordCount: number }) {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-10 rounded-[48px] border border-white/20 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Написано сегодня</p>
          <p className="text-4xl font-serif font-bold">{wordCount}</p>
        </div>
        <div className="bg-white p-10 rounded-[48px] border border-white/20 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Время в сессии</p>
          <p className="text-4xl font-serif font-bold">42м</p>
        </div>
        <div className="bg-white p-10 rounded-[48px] border border-white/20 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Темп (сл/мин)</p>
          <p className="text-4xl font-serif font-bold">38</p>
        </div>
      </div>
      
      <div className="h-64 bg-white/50 backdrop-blur-md rounded-[48px] border border-white/20 flex items-center justify-center text-gray-300 italic">
        График продуктивности будет доступен после завершения сессии
      </div>
    </div>
  );
}
