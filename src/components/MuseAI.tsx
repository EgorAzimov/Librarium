import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc } from 'firebase/firestore';
import { Chapter, Project } from '../types';
import { Sparkles, Brain, Volume2, AlertTriangle, Wand2, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface MuseAIProps {
  projectId: string | null;
}

export default function MuseAI({ projectId }: MuseAIProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  // const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!projectId) return;
    const projUnsubscribe = onSnapshot(doc(db, 'projects', projectId), (doc) => {
      setProject({ id: doc.id, ...doc.data() } as Project);
    });
    const chaptersQuery = query(collection(db, 'projects', projectId, 'chapters'), orderBy('order'));
    const chaptersUnsubscribe = onSnapshot(chaptersQuery, (snapshot) => {
      const chaps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Chapter));
      setChapters(chaps);
      setActiveChapter(prev => prev || chaps[0]);
    });
    return () => {
      projUnsubscribe();
      chaptersUnsubscribe();
    };
  }, [projectId]);

  const runAI = async (type: 'plot' | 'style' | 'logic') => {
    if (!activeChapter || !project) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const model = "gemini-3.1-pro-preview";
      
      let prompt = "";
      if (type === 'plot') {
        prompt = `На основе следующего текста главы и жанра "${project.metadata.genres.join(', ')}", предложи 5 вариантов развития сюжета для следующей сцены. Учитывай психотипы персонажей.
        Текст: ${activeChapter.content}`;
      } else if (type === 'style') {
        prompt = `Проанализируй стиль следующего текста на соответствие жанру "${project.metadata.genres.join(', ')}". Проверь наличие специфической терминологии и атмосферы. Дай рекомендации.
        Текст: ${activeChapter.content}`;
      } else if (type === 'logic') {
        prompt = `Просканируй текст на наличие логических дыр, противоречий в действиях персонажей или временных несоответствий.
        Текст: ${activeChapter.content}`;
      }

      const result = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      
      setAnalysis({ type, text: result.text });
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTTS = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    if (!activeChapter?.content) return;

    const newUtterance = new SpeechSynthesisUtterance(activeChapter.content);
    newUtterance.lang = 'ru-RU';
    newUtterance.onend = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(newUtterance);
    setIsPlaying(true);
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Нейро-Муза «Муза»</h2>
            <p className="text-xs text-gray-400 italic">Творческий ИИ-ассистент и аналитик</p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-8 flex gap-8 overflow-hidden">
        {/* Left Panel: Tools */}
        <div className="w-80 flex flex-col gap-4">
          <button 
            onClick={() => runAI('plot')}
            disabled={loading}
            className="bg-white p-6 rounded-[32px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="bg-amber-100 w-10 h-10 rounded-xl flex items-center justify-center text-amber-600 mb-4 group-hover:bg-amber-600 group-hover:text-white transition-all">
              <Wand2 size={20} />
            </div>
            <h3 className="font-bold mb-1">Генератор идей</h3>
            <p className="text-xs text-gray-400">5 вариантов развития сцены</p>
          </button>

          <button 
            onClick={() => runAI('style')}
            disabled={loading}
            className="bg-white p-6 rounded-[32px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="bg-blue-100 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Brain size={20} />
            </div>
            <h3 className="font-bold mb-1">Стилистический имитатор</h3>
            <p className="text-xs text-gray-400">Анализ жанрового соответствия</p>
          </button>

          <button 
            onClick={() => runAI('logic')}
            disabled={loading}
            className="bg-white p-6 rounded-[32px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="bg-red-100 w-10 h-10 rounded-xl flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-600 group-hover:text-white transition-all">
              <AlertTriangle size={20} />
            </div>
            <h3 className="font-bold mb-1">Детектор логических дыр</h3>
            <p className="text-xs text-gray-400">Поиск сюжетных противоречий</p>
          </button>

          <button 
            onClick={handleTTS}
            className="bg-white p-6 rounded-[32px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all", isPlaying ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white")}>
              {isPlaying ? <Pause size={20} /> : <Volume2 size={20} />}
            </div>
            <h3 className="font-bold mb-1">Чтение вслух (AI TTS)</h3>
            <p className="text-xs text-gray-400">Озвучка для поиска фальши</p>
          </button>
        </div>

        {/* Right Panel: Content & Results */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <div className="bg-white rounded-[40px] border border-[#5A5A40]/10 p-8 flex flex-col h-1/2 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Текущая глава</h3>
              <select 
                value={activeChapter?.id} 
                onChange={(e) => setActiveChapter(chapters.find(c => c.id === e.target.value) || null)}
                className="bg-gray-50 border-none rounded-xl text-xs font-bold p-2 focus:ring-0"
              >
                {chapters.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
            </div>
            <div className="flex-1 overflow-y-auto font-serif text-lg leading-relaxed text-gray-700 italic">
              {activeChapter?.content || "Текст отсутствует..."}
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-[#5A5A40]/10 p-8 flex flex-col h-1/2 overflow-hidden relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Результат анализа</h3>
              {loading && <div className="animate-pulse text-xs font-bold text-[#5A5A40]">Муза думает...</div>}
            </div>
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {analysis ? (
                  <motion.div 
                    key={analysis.type}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="prose prose-sm max-w-none whitespace-pre-wrap font-sans text-gray-700"
                  >
                    {analysis.text}
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 italic">
                    <Sparkles size={48} className="mb-4 opacity-20" />
                    <p>Выберите инструмент слева, чтобы начать анализ</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
