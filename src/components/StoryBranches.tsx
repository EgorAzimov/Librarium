import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, GitBranch, GitCommit, GitMerge, Clock, FileText, Sparkles, Brain, Zap } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface StoryBranchesProps {
  currentContent?: string;
}

export default function StoryBranches({ currentContent }: StoryBranchesProps) {
  const [activeBranch, setActiveBranch] = useState('main');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiBranches, setAiBranches] = useState<{ id: string; title: string; description: string; timeline: string }[]>([]);

  const generateAIPath = async () => {
    if (!currentContent) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `На основе следующего текста предложи 3 стилистически точных варианта продолжения сюжета. 
        Для каждого варианта укажи:
        1. Заголовок (кратко)
        2. Описание (1-2 предложения)
        3. Шкала времени (например, "Через 5 минут", "Через год", "В далеком будущем")
        
        Текст: ${currentContent.substring(0, 2000)}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                description: { type: "string" },
                timeline: { type: "string" }
              },
              required: ["id", "title", "description", "timeline"]
            }
          }
        }
      });

      const data = JSON.parse(response.text);
      setAiBranches(data);
    } catch (error) {
      console.error('AI Generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const branches = [
    { id: 'main', name: 'Основной сюжет', color: 'bg-indigo-500', commits: 24, lastUpdate: '2 ч. назад' },
    { id: 'alt-ending', name: 'Альтернативная концовка', color: 'bg-emerald-500', commits: 5, lastUpdate: '1 д. назад' },
    { id: 'dark-path', name: 'Темный путь (Эксперимент)', color: 'bg-red-500', commits: 12, lastUpdate: '3 д. назад' },
  ];

  const commits = [
    { id: 'c1', branch: 'main', message: 'Глава 1: Пробуждение', author: 'Егор', time: '10:00', type: 'commit' },
    { id: 'c2', branch: 'main', message: 'Добавлен диалог с наставником', author: 'Егор', time: '11:30', type: 'commit' },
    { id: 'c3', branch: 'alt-ending', message: 'Ветвление: Герой отказывается от квеста', author: 'Егор', time: 'Вчера', type: 'branch' },
    { id: 'c4', branch: 'alt-ending', message: 'Сцена в таверне (Альтернатива)', author: 'Егор', time: 'Вчера', type: 'commit' },
    { id: 'c5', branch: 'main', message: 'Глава 2: Путь через лес', author: 'Егор', time: 'Сегодня', type: 'commit' },
    { id: 'c6', branch: 'dark-path', message: 'Ветвление: Герой убивает стражника', author: 'Егор', time: '3 д. назад', type: 'branch' },
    { id: 'c7', branch: 'dark-path', message: 'Побег из города', author: 'Егор', time: '3 д. назад', type: 'commit' },
  ];

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <Layers size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Ветвление сюжета (Neural Versioning)</h2>
            <p className="text-xs text-gray-400 italic">Визуальный таймлайн и слои текста</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={generateAIPath}
            disabled={isGenerating}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20 disabled:opacity-50"
          >
            <Sparkles size={18} className={isGenerating ? "animate-spin" : ""} />
            {isGenerating ? "Генерация..." : "AI Ветвление"}
          </button>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
            <GitBranch size={18} />
            Новая ветка
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Branches */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          {aiBranches.length > 0 && (
            <div className="p-6 border-b border-gray-200 bg-indigo-50/30">
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-2">
                <Brain size={14} />
                AI Предложения
              </h3>
              <div className="space-y-3">
                {aiBranches.map(branch => (
                  <div key={branch.id} className="p-4 bg-white rounded-xl border border-indigo-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{branch.timeline}</span>
                      <Zap size={12} className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{branch.title}</h4>
                    <p className="text-xs text-gray-500 line-clamp-2">{branch.description}</p>
                    <button className="mt-3 w-full py-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-600 hover:text-white transition-all">
                      Создать ветку
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Сюжетные линии</h3>
            <div className="space-y-3">
              {branches.map(branch => (
                <button
                  key={branch.id}
                  onClick={() => setActiveBranch(branch.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    activeBranch === branch.id
                      ? 'bg-indigo-50 border-indigo-200 shadow-sm ring-1 ring-indigo-600'
                      : 'bg-white border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-3 h-3 rounded-full ${branch.color}`}></div>
                    <span className="font-bold text-gray-900">{branch.name}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{branch.commits} слоев</span>
                    <span>{branch.lastUpdate}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="p-6 bg-gray-50 flex-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Слои текста (Layers)</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                <input type="checkbox" defaultChecked className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm font-medium">Черновик (Draft)</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                <input type="checkbox" defaultChecked className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm font-medium">Редактура (Edits)</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm opacity-50">
                <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm font-medium">Комментарии беты</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Area: Timeline */}
        <div className="flex-1 p-10 overflow-y-auto bg-gray-50 relative">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Clock className="text-indigo-600" />
              Таймлайн изменений
            </h3>

            <div className="relative border-l-2 border-gray-200 ml-6 space-y-8">
              {commits.filter(c => c.branch === activeBranch || c.branch === 'main').map((commit, index) => (
                <motion.div 
                  key={commit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-10"
                >
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-gray-50 flex items-center justify-center ${
                    commit.type === 'branch' ? 'bg-emerald-500' : 'bg-indigo-500'
                  }`}>
                    {commit.type === 'branch' && <GitBranch size={10} className="text-white absolute" />}
                  </div>

                  {/* Content Card */}
                  <div className={`bg-white p-6 rounded-2xl border shadow-sm transition-all hover:shadow-md ${
                    commit.type === 'branch' ? 'border-emerald-200' : 'border-gray-200'
                  }`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                        {commit.type === 'branch' ? <GitBranch size={18} className="text-emerald-500" /> : <GitCommit size={18} className="text-indigo-500" />}
                        {commit.message}
                      </h4>
                      <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{commit.time}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-[10px]">Е</div>
                        <span>{commit.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText size={14} />
                        <span>+342 слова</span>
                      </div>
                    </div>
                    
                    {commit.type === 'branch' && (
                      <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
                        <button className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors">
                          Переключиться на ветку
                        </button>
                        <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1">
                          <GitMerge size={14} />
                          Слить с основной
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
