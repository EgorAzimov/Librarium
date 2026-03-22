import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, TrendingUp, Tag, FileText, Download, Globe, Zap, CheckCircle, Search } from 'lucide-react';

export default function MarketOptimizer() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
    }, 3000);
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Маркетинг (Market Optimizer)</h2>
            <p className="text-xs text-gray-400 italic">Предсказательная аналитика и генерация Press-kit</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50"
          >
            {isGenerating ? <Zap size={18} className="animate-pulse" /> : <FileText size={18} />}
            {isGenerating ? 'Генерация...' : 'Создать Press-kit'}
          </button>
        </div>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Analytics */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Target size={20} className="text-indigo-600" />
                Анализ целевой аудитории (ЦА)
              </h3>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ядро аудитории</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">25-34 <span className="text-lg text-gray-500 font-normal">года</span></p>
                  <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
                    <TrendingUp size={16} />
                    <span>Высокий интерес к жанру</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Гендерное распределение</p>
                  <div className="flex h-4 bg-gray-200 rounded-full overflow-hidden mb-2">
                    <div className="bg-blue-500 w-[60%]"></div>
                    <div className="bg-pink-500 w-[40%]"></div>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-gray-600">
                    <span>Мужчины 60%</span>
                    <span>Женщины 40%</span>
                  </div>
                </div>
              </div>

              <h4 className="font-bold text-gray-900 mb-4">Интересы читателей:</h4>
              <div className="flex flex-wrap gap-3">
                {['Киберпанк', 'ИИ', 'Антиутопия', 'Философия', 'Детектив', 'Технологии'].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium border border-indigo-100">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Tag size={20} className="text-indigo-600" />
                Оптимизация метаданных (SEO)
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Оптимальный заголовок (A/B Тест)</label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                      <span className="font-medium text-emerald-900">Кибер-Рассвет: Эхо Пустоты</span>
                      <span className="text-emerald-600 font-bold text-sm">92% CTR</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-xl">
                      <span className="font-medium text-gray-700">Эхо Пустоты (Киберпанк)</span>
                      <span className="text-gray-500 font-bold text-sm">74% CTR</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Ключевые слова для Amazon/LitRes</label>
                  <div className="flex flex-wrap gap-2">
                    {['cyberpunk novel', 'ai uprising', 'dystopian future', 'sci-fi thriller', 'hacker protagonist'].map((kw, i) => (
                      <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium border border-gray-200 flex items-center gap-1">
                        <Search size={12} />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Press-Kit */}
          <div className="space-y-8">
            <div className="bg-indigo-600 p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              
              <h3 className="text-2xl font-bold mb-2 relative z-10">Press-kit Генератор</h3>
              <p className="text-indigo-200 text-sm mb-8 relative z-10">Автоматическое создание материалов для издателей и блогеров.</p>

              {generated ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 relative z-10"
                >
                  <div className="flex items-center justify-center mb-4 text-emerald-400">
                    <CheckCircle size={48} />
                  </div>
                  <h4 className="text-center font-bold text-lg mb-2">Press-kit готов!</h4>
                  <p className="text-center text-sm text-indigo-200 mb-6">Архив содержит синопсис, обложки, баннеры и пресс-релиз.</p>
                  <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                    <Download size={18} />
                    Скачать ZIP (14.2 MB)
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-3 text-sm text-indigo-100">
                    <CheckCircle size={16} className="text-indigo-300" />
                    <span>Синопсис (Краткий/Полный)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-indigo-100">
                    <CheckCircle size={16} className="text-indigo-300" />
                    <span>Логлайн и Elevator Pitch</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-indigo-100">
                    <CheckCircle size={16} className="text-indigo-300" />
                    <span>Обложки (High-Res)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-indigo-100">
                    <CheckCircle size={16} className="text-indigo-300" />
                    <span>Баннеры для соцсетей</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-indigo-100">
                    <CheckCircle size={16} className="text-indigo-300" />
                    <span>Интервью с автором (Q&A)</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Globe size={18} className="text-indigo-600" />
                Платформы дистрибуции
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="font-medium text-sm">Amazon KDP</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Высокий шанс</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="font-medium text-sm">LitRes</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Высокий шанс</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="font-medium text-sm">Wattpad</span>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">Средний шанс</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
