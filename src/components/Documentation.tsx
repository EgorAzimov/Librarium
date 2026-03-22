import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Book, FileText, Layers, Users, Map, Zap, Settings, ShieldCheck, PenTool, LayoutDashboard, Sparkles, Globe, Brain, Plus, AlertCircle, DollarSign, QrCode, Download, Eye, MessageSquare, Share2, BarChart3, Clock, Lock, Cpu, BookOpen, Edit, GitBranch, Network, Box, Maximize, Scissors, Shield } from 'lucide-react';

export default function Documentation() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const sections = [
    { id: 'dashboard', title: 'Дашборд (Стартовый экран)', icon: LayoutDashboard },
    { id: 'editor', title: 'Ателье автора (Редактор)', icon: PenTool },
    { id: 'muse', title: 'Нейро-Муза', icon: Sparkles },
    { id: 'world-hub', title: 'Лаборатория мира', icon: Globe },
    { id: 'conlang', title: 'Языки (Conlang)', icon: Book },
    { id: 'genealogy', title: 'Генеалогия', icon: Users },
    { id: 'edit-bay', title: 'Редакторский отсек', icon: FileText },
    { id: 'production', title: 'Производственный хаб', icon: Layers },
    { id: 'format-forge', title: 'Кузня Форматов', icon: Layers },
    { id: 'legal-vault', title: 'Юридический сейф', icon: ShieldCheck },
    { id: 'contracts', title: 'Шаблоны контрактов', icon: FileText },
    { id: 'piracy', title: 'Анти-Пиратство', icon: ShieldCheck },
    { id: 'reader-portal', title: 'Мост читателя', icon: Users },
    { id: 'beta-tools', title: 'Бета-ридинг', icon: Users },
    { id: 'interactive', title: 'QR-коды', icon: Zap },
    { id: 'codex-forge', title: 'Кузница кодекса', icon: Zap },
    { id: 'settings', title: 'Настройки', icon: Settings },
    { id: 'library3d', title: '3D-Библиотека', icon: Book },
    { id: 'story-graph', title: 'Граф сюжета (X-Ray)', icon: Map },
    { id: 'story-branches', title: 'Ветвление сюжета', icon: Layers },
    { id: 'libron', title: 'Браузер Libron', icon: Globe },
    { id: 'market-optimizer', title: 'Маркетинг (Market Optimizer)', icon: Zap },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Дашборд (Стартовый экран)</h2>
            <p className="text-gray-600">Главный экран приложения, встречающий автора 3D-анимацией и быстрым доступом к проектам.</p>
            <div className="bg-gray-100 p-6 rounded-2xl border border-gray-200">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-3 bg-white p-4 rounded-xl shadow-sm text-center border border-gray-200">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">The Crown</span>
                </div>
                <div className="col-span-3 h-32 bg-gradient-to-br from-red-500/20 to-blue-500/20 rounded-xl border border-gray-200 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/gear/800/400')] bg-cover opacity-10"></div>
                  <span className="text-gray-500 font-bold text-lg">The Canvas (3D Gear Animation)</span>
                </div>
                <div className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Продолжить</span>
                  <p className="text-lg font-bold mt-2">Глава 12: Последний рубеж</p>
                  <div className="mt-4 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-[78%] bg-indigo-600"></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center justify-center gap-2">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full"><Plus size={20} /></div>
                  <span className="text-xs font-bold">Новый проект</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'editor':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Ателье автора (Редактор)</h2>
            <p className="text-gray-600">Основное рабочее пространство для написания текста с поддержкой дзен-режима и атмосферных тем.</p>
            <div className="bg-gray-100 p-6 rounded-2xl border border-gray-200">
              <div className="flex gap-4 h-48">
                <div className="w-1/4 bg-white rounded-xl border border-gray-200 p-4 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-full"></div>
                  <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                  <div className="h-3 bg-indigo-100 rounded w-full"></div>
                </div>
                <div className="flex-1 bg-white rounded-xl border border-gray-200 p-8 space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto"></div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-100 rounded w-full"></div>
                    <div className="h-2 bg-gray-100 rounded w-full"></div>
                    <div className="h-2 bg-gray-100 rounded w-4/5"></div>
                  </div>
                </div>
                <div className="w-1/4 bg-white rounded-xl border border-gray-200 p-4">
                  <div className="h-full bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center text-[10px] text-gray-400 font-bold uppercase">X-Ray Panel</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'muse':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                <Sparkles size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Нейро-Муза</h2>
                <p className="text-gray-500">Ваш персональный ИИ-соавтор и литературный аналитик</p>
              </div>
            </div>
            
            <div className="prose prose-indigo max-w-none">
              <p>
                Нейро-Муза — это не просто чат-бот, а глубоко интегрированная система искусственного интеллекта, 
                обученная понимать структуру повествования. Она помогает преодолеть творческий кризис, 
                предлагая варианты развития сюжета, анализируя психологическую достоверность персонажей 
                и проверяя текст на соответствие заданному стилю.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <h4 className="text-amber-900 font-bold flex items-center gap-2 mb-2">
                    <Brain size={16} /> Психологический профиль
                  </h4>
                  <p className="text-xs text-amber-800">Анализ мотивации персонажей и их эмоционального состояния в каждой сцене. Муза подскажет, если герой ведет себя неестественно.</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <h4 className="text-amber-900 font-bold flex items-center gap-2 mb-2">
                    <Zap size={16} /> Детектор сюжетных дыр
                  </h4>
                  <p className="text-xs text-amber-800">Автоматический поиск логических несоответствий в хронологии, способностях героев и фактах мира.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-950 p-8 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-50"></div>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Cpu size={160} />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-amber-400 font-mono text-xs uppercase tracking-[0.2em]">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                    Neural Engine: Active
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono">Model: Muse-v4.2-Pro</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-4">
                    <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Эмоциональный фон</div>
                    <div className="space-y-3">
                      {[
                        { label: 'Напряжение', val: 85, color: 'bg-red-500' },
                        { label: 'Меланхолия', val: 30, color: 'bg-blue-500' },
                        { label: 'Тайна', val: 60, color: 'bg-purple-500' }
                      ].map(stat => (
                        <div key={stat.label} className="space-y-1">
                          <div className="flex justify-between text-[8px] uppercase text-gray-500">
                            <span>{stat.label}</span>
                            <span>{stat.val}%</span>
                          </div>
                          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${stat.color} shadow-[0_0_8px_rgba(0,0,0,0.5)]`} style={{ width: `${stat.val}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2 bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Анализ текущей сцены</div>
                      <Sparkles size={14} className="text-amber-400" />
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5 font-serif text-sm text-gray-300 leading-relaxed italic">
                      "Тень скользнула по стене, и в этот момент... <span className="text-amber-400/80 underline decoration-dotted underline-offset-4">Марк почувствовал, как холод пробирает до костей.</span>"
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-1 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                        <p className="text-[10px] text-amber-200 leading-tight">
                          <strong className="block mb-1">Совет Музы:</strong>
                          Добавьте описание звука — например, далекий звон колокола, чтобы усилить атмосферу тревоги.
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="px-4 py-2 bg-amber-500 text-black text-[10px] font-black rounded-lg hover:bg-amber-400 transition-colors uppercase">Применить</button>
                        <button className="px-4 py-2 bg-white/10 text-white text-[10px] font-black rounded-lg hover:bg-white/20 transition-colors uppercase">Варианты</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'world-hub':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                <Globe size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Лаборатория мира</h2>
                <p className="text-gray-500">Архитектура вселенной: от физики до мифологии</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Центральный узел для хранения всех знаний о вашем мире. Система позволяет структурировать 
                информацию по категориям, создавать перекрестные ссылки и визуализировать связи между 
                событиями, персонажами и географическими объектами.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold text-xs uppercase mb-1">Хронология</h4>
                  <p className="text-[10px] text-blue-800">Интерактивная лента времени с поддержкой нескольких календарей и эпох.</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold text-xs uppercase mb-1">Магия и Технологии</h4>
                  <p className="text-[10px] text-blue-800">Конструктор правил: от законов термодинамики до систем заклинаний.</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold text-xs uppercase mb-1">Бестиарий</h4>
                  <p className="text-[10px] text-blue-800">Подробные карточки существ с описанием биологии, среды обитания и повадок.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[400px]">
                <div className="flex border-b border-gray-100 bg-gray-50/50">
                  {['Карта', 'Хронология', 'Энциклопедия', 'Связи'].map((t, i) => (
                    <div key={t} className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest cursor-pointer ${i === 0 ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-gray-400 hover:text-gray-600'}`}>
                      {t}
                    </div>
                  ))}
                </div>
                <div className="flex-1 flex overflow-hidden">
                  <div className="w-2/3 relative border-r border-gray-100 bg-slate-50">
                    <img src="https://picsum.photos/seed/fantasy-map/800/600" alt="World Map" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-multiply" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 p-8">
                      <div className="relative w-full h-full">
                        <div className="absolute top-1/4 left-1/3 group cursor-pointer">
                          <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-bounce"></div>
                          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow-sm text-[8px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Цитадель Рассвета</div>
                        </div>
                        <div className="absolute bottom-1/3 right-1/4 group cursor-pointer">
                          <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-lg"></div>
                          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow-sm text-[8px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Выжженные земли</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-1/3 p-6 space-y-6 overflow-y-auto bg-white">
                    <div className="space-y-4">
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Инфо-панель</div>
                      <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-2">
                        <h5 className="text-xs font-bold text-blue-900">Цитадель Рассвета</h5>
                        <p className="text-[10px] text-blue-800 leading-relaxed">Древняя крепость, построенная на вершине Небесного Пика. Является оплотом Ордена Света.</p>
                      </div>
                      <div className="space-y-2">
                        <div className="text-[10px] font-bold text-gray-400 uppercase">Связанные персонажи</div>
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                              <img src={`https://picsum.photos/seed/char${i}/32/32`} alt="Char" referrerPolicy="no-referrer" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'conlang':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
                <Book size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Языки (Conlang)</h2>
                <p className="text-gray-500">Лингвистический конструктор для создания живых языков</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Инструмент для серьезных лингвистов и авторов фэнтези. Позволяет не просто составлять списки слов, 
                а проектировать фонетические правила, грамматические структуры и даже уникальные системы письма.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                  <h4 className="text-purple-900 font-bold text-xs uppercase mb-1">Фонетическая эволюция</h4>
                  <p className="text-[10px] text-purple-800">Симуляция изменения звуков с течением времени для создания родственных диалектов.</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                  <h4 className="text-purple-900 font-bold text-xs uppercase mb-1">Дизайнер письменности</h4>
                  <p className="text-[10px] text-purple-800">Создание собственных алфавитов, рун или иероглифов с поддержкой каллиграфии.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xl flex flex-col h-[400px]">
                  <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center text-[10px] text-white font-bold">A</div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Словарь: Элвен-Ти</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 bg-purple-100 text-purple-600 rounded text-[8px] font-bold uppercase">1,240 слов</div>
                      <Plus size={16} className="text-indigo-600 cursor-pointer" />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
                    {[
                      { word: 'Lúthien', trans: 'Цветок надежды', type: 'сущ.', pron: '/luːθi.en/' },
                      { word: 'Valar', trans: 'Силы/Боги', type: 'сущ. мн.ч.', pron: '/va.lar/' },
                      { word: 'Mellon', trans: 'Друг', type: 'сущ.', pron: '/mel.lon/' },
                      { word: 'Eärendil', trans: 'Морской влюбленный', type: 'имя', pron: '/e.a.ren.dil/' },
                      { word: 'Namarie', trans: 'Прощай', type: 'межд.', pron: '/na.ma.ri.e/' },
                    ].map(item => (
                      <div key={item.word} className="p-4 flex justify-between items-center hover:bg-purple-50/30 transition-colors group">
                        <div className="flex items-center gap-4">
                          <div className="text-lg font-serif text-purple-900 group-hover:text-purple-600 transition-colors">{item.word}</div>
                          <div className="text-[10px] font-mono text-gray-400">{item.pron}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-700">{item.trans}</div>
                          <div className="text-[8px] text-gray-400 uppercase font-bold">{item.type}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-purple-600 rounded-2xl p-6 text-white space-y-4 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Zap size={80} />
                    </div>
                    <div className="text-[10px] font-bold uppercase opacity-60 tracking-widest">Фонетика</div>
                    <div className="grid grid-cols-4 gap-2">
                      {['a', 'e', 'i', 'o', 'u', 'y', 'th', 'dh', 'kh', 'sh', 'zh', 'ng'].map(p => (
                        <div key={p} className="aspect-square bg-white/10 rounded-lg flex items-center justify-center text-xs font-mono hover:bg-white/20 transition-colors cursor-pointer">{p}</div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <div className="text-[10px] font-bold uppercase opacity-60 mb-3 tracking-widest">Грамматика</div>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] uppercase">
                            <span>Склонения</span>
                            <span>75%</span>
                          </div>
                          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-white"></div>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] uppercase">
                            <span>Спряжения</span>
                            <span>40%</span>
                          </div>
                          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full w-2/5 bg-white"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-lg text-center space-y-3">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Письменность</div>
                    <div className="h-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center">
                      <span className="text-4xl font-serif text-purple-300 opacity-50">᚛ᚃᚑᚅ᚜</span>
                    </div>
                    <button className="w-full py-2 bg-purple-50 text-purple-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-purple-100 transition-colors">Открыть редактор</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'genealogy':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <Users size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Генеалогия</h2>
                <p className="text-gray-500">Визуализация родственных связей и наследования</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Создавайте сложные семейные древа, отслеживайте линии наследования престолов или магических способностей. 
                Система автоматически проверяет хронологическую логику и подсвечивает конфликты в датах жизни персонажей.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">Генетические черты</h4>
                  <p className="text-[10px] text-emerald-800">Наследование цвета глаз, магических талантов или проклятий через поколения.</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">Династические события</h4>
                  <p className="text-[10px] text-emerald-800">Автоматическая генерация войн роз, союзов и предательств на основе связей.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-12 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
              
              <div className="relative z-10 w-full max-w-2xl">
                {/* Tree Structure Mockup */}
                <div className="flex flex-col items-center gap-16">
                  {/* Root */}
                  <div className="relative group">
                    <div className="w-20 h-20 rounded-2xl border-4 border-emerald-500 p-1 bg-white shadow-[0_0_30px_rgba(16,185,129,0.3)] transform group-hover:scale-110 transition-transform cursor-pointer">
                      <img src="https://picsum.photos/seed/king-regis/128/128" alt="King" className="w-full h-full rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-2 py-0.5 rounded text-[8px] font-black uppercase whitespace-nowrap">Король Регис III</div>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex gap-32 relative">
                    {/* Connection Lines */}
                    <svg className="absolute -top-16 left-1/2 -translate-x-1/2 w-[140%] h-16 pointer-events-none overflow-visible">
                      <path d="M 50% 0 L 50% 32 Q 50% 48 30% 48 L 10% 48 Q -10% 48 -10% 64 L -10% 80" fill="none" stroke="#10b981" strokeWidth="2" strokeOpacity="0.3" />
                      <path d="M 50% 0 L 50% 32 Q 50% 48 70% 48 L 90% 48 Q 110% 48 110% 64 L 110% 80" fill="none" stroke="#10b981" strokeWidth="2" strokeOpacity="0.3" />
                      <line x1="50%" y1="0" x2="50%" y2="80" stroke="#10b981" strokeWidth="2" strokeOpacity="0.3" />
                    </svg>

                    {[
                      { name: 'Принц Ноктис', seed: 'noctis', status: 'Наследник' },
                      { name: 'Принцесса Луна', seed: 'luna', status: 'Изгнанница' },
                      { name: 'Бастард Морган', seed: 'morgan', status: 'Скрыт' }
                    ].map((child, idx) => (
                      <div key={child.name} className="relative group">
                        <div className={`w-16 h-16 rounded-2xl border-2 ${idx === 2 ? 'border-dashed border-gray-500' : 'border-emerald-500/50'} p-1 bg-white/10 backdrop-blur-md transform group-hover:scale-110 transition-transform cursor-pointer`}>
                          <img src={`https://picsum.photos/seed/${child.seed}/128/128`} alt={child.name} className={`w-full h-full rounded-xl object-cover ${idx === 2 ? 'opacity-30 grayscale' : ''}`} referrerPolicy="no-referrer" />
                          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-[7px] font-bold uppercase whitespace-nowrap">{child.name}</div>
                          <div className={`absolute -top-2 -right-2 px-1.5 py-0.5 rounded text-[6px] font-black uppercase ${idx === 0 ? 'bg-emerald-500 text-black' : idx === 1 ? 'bg-amber-500 text-black' : 'bg-gray-700 text-white'}`}>
                            {child.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Info Mockup */}
              <div className="absolute top-8 right-8 w-48 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 space-y-4 shadow-2xl">
                <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Анализ крови</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[8px] text-gray-400 uppercase">
                    <span>Магия Огня</span>
                    <span>88%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[88%] bg-orange-500"></div>
                  </div>
                </div>
                <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <p className="text-[8px] text-emerald-200 leading-tight italic">"Обнаружен конфликт: Принц Ноктис не может быть сыном Региса по дате рождения..."</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'edit-bay':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                <FileText size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Редакторский отсек</h2>
                <p className="text-gray-500">Профессиональная шлифовка текста и работа с правками</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Место, где черновик превращается в шедевр. Инструментарий включает сравнение версий, 
                интеллектуальный поиск повторов, проверку ритмики предложений и удобную систему 
                комментирования для работы с внешними редакторами.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                  <h4 className="text-orange-900 font-bold text-xs uppercase mb-1">Анализ ритмики</h4>
                  <p className="text-[10px] text-orange-800">Визуализация длины предложений для создания динамичного или тягучего повествования.</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                  <h4 className="text-orange-900 font-bold text-xs uppercase mb-1">Стилистический аудит</h4>
                  <p className="text-[10px] text-orange-800">Поиск слов-паразитов, тавтологий и канцеляризмов, специфичных для вашего стиля.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="flex gap-8 h-[400px]">
                <div className="flex-1 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
                  <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Diff Viewer: v2.4 vs v2.3</span>
                  </div>
                  <div className="flex-1 p-8 font-serif text-sm leading-relaxed overflow-y-auto">
                    <p className="mb-4">
                      Он вошел в комнату, <span className="bg-red-100 text-red-700 line-through px-1">громко хлопая дверью</span> <span className="bg-emerald-100 text-emerald-700 px-1">стараясь не производить лишнего шума</span>. 
                      Воздух был тяжелым, пропитанным запахом <span className="bg-amber-100 border-b-2 border-amber-500">старой кожи и пыли</span>.
                    </p>
                    <p className="text-gray-400">
                      Марк замер, прислушиваясь к биению собственного сердца. Каждое мгновение казалось вечностью...
                    </p>
                  </div>
                </div>
                <div className="w-80 space-y-6 flex flex-col">
                  <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xl space-y-4">
                    <div className="flex items-center gap-2 text-orange-600">
                      <MessageSquare size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Правки редактора</span>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 relative group cursor-pointer hover:bg-orange-50 transition-colors">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 rounded-full bg-indigo-600 text-[8px] text-white flex items-center justify-center font-bold">JD</div>
                          <span className="text-[8px] font-bold">John Doe</span>
                        </div>
                        <p className="text-[10px] text-gray-600 leading-tight">"Слишком много 'был/было' в этом абзаце. Попробуй перефразировать."</p>
                        <div className="absolute -right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1 bg-emerald-500 text-white rounded-full"><Plus size={10} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 bg-indigo-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <BarChart3 size={80} />
                    </div>
                    <div className="text-[10px] font-bold uppercase opacity-60 tracking-widest mb-4">Ритмика текста</div>
                    <div className="flex items-end gap-1 h-24">
                      {[20, 45, 15, 80, 30, 60, 25, 90, 40, 55].map((h, i) => (
                        <div key={i} className={`flex-1 rounded-t-sm transition-all hover:scale-y-110 cursor-help ${h > 70 ? 'bg-red-400' : h < 20 ? 'bg-blue-400' : 'bg-indigo-400'}`} style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                    <div className="mt-4 flex justify-between text-[8px] uppercase opacity-60 font-bold">
                      <span>Начало</span>
                      <span>Конец главы</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'production':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                <Layers size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Производственный хаб</h2>
                <p className="text-gray-500">Управление жизненным циклом издания</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Командный центр для управления всеми процессами: от написания первой главы до 
                отправки макета в типографию. Встроенная Канбан-доска позволяет визуализировать 
                прогресс и не пропускать дедлайны.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">Бюджетирование</h4>
                  <p className="text-[10px] text-indigo-800">Контроль расходов на корректуру, обложку и маркетинг с автоматическим расчетом окупаемости.</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">Управление ресурсами</h4>
                  <p className="text-[10px] text-indigo-800">База проверенных фрилансеров (художников, верстальщиков) с системой рейтингов.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="grid grid-cols-3 gap-6 h-[400px]">
                {[
                  { title: 'В работе', color: 'bg-blue-500', tasks: [
                    { name: 'Глава 14: Осада', tag: 'Текст', priority: 'High' },
                    { name: 'Концепт обложки', tag: 'Арт', priority: 'Medium' }
                  ]},
                  { title: 'Редактура', color: 'bg-amber-500', tasks: [
                    { name: 'Глава 12: Финал', tag: 'Правки', priority: 'Critical' }
                  ]},
                  { title: 'Готово', color: 'bg-emerald-500', tasks: [
                    { name: 'Синопсис', tag: 'Документы', priority: 'Low' },
                    { name: 'Карта мира', tag: 'Арт', priority: 'Low' }
                  ]},
                ].map(col => (
                  <div key={col.title} className="bg-gray-50/50 rounded-2xl border border-gray-200 p-4 flex flex-col gap-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${col.color}`}></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{col.title}</span>
                      </div>
                      <span className="text-[8px] font-bold text-gray-400 bg-white px-1.5 py-0.5 rounded border border-gray-100">{col.tasks.length}</span>
                    </div>
                    <div className="space-y-3 overflow-y-auto pr-1">
                      {col.tasks.map(task => (
                        <div key={task.name} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                          <div className="flex justify-between items-start mb-2">
                            <span className={`text-[6px] font-black uppercase px-1.5 py-0.5 rounded ${
                              task.priority === 'Critical' ? 'bg-red-100 text-red-600' : 
                              task.priority === 'High' ? 'bg-orange-100 text-orange-600' : 
                              'bg-gray-100 text-gray-600'
                            }`}>{task.priority}</span>
                            <Clock size={10} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
                          </div>
                          <h5 className="text-[10px] font-bold text-gray-800 mb-2">{task.name}</h5>
                          <div className="flex items-center justify-between">
                            <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">{task.tag}</span>
                            <div className="w-4 h-4 rounded-full bg-gray-100 border border-white"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'format-forge':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
                <Layers size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Кузня Форматов</h2>
                <p className="text-gray-500">Профессиональная верстка в один клик</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Забудьте о сложностях форматирования. Кузня Форматов автоматически подготавливает вашу книгу 
                для Amazon, LitRes, Apple Books и печатных сервисов, соблюдая все технические требования 
                площадок и сохраняя идеальную типографику.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
                  <h4 className="text-rose-900 font-bold text-xs uppercase mb-1">Кастомный CSS</h4>
                  <p className="text-[10px] text-rose-800">Полный контроль над стилями электронных книг для продвинутых пользователей.</p>
                </div>
                <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
                  <h4 className="text-rose-900 font-bold text-xs uppercase mb-1">Print-Ready PDF</h4>
                  <p className="text-[10px] text-rose-800">Генерация файлов для типографии с учетом вылетов под обрез и цветового профиля CMYK.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-30"></div>
              <div className="relative z-10 flex gap-12 items-center">
                <div className="flex-1 space-y-8">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'ePub 3.0', status: 'Ready', icon: '📱' },
                      { name: 'MOBI (Kindle)', status: 'Ready', icon: '🔥' },
                      { name: 'PDF (Print)', status: 'Processing', icon: '🖨️' },
                      { name: 'FB2', status: 'Ready', icon: '📖' }
                    ].map(f => (
                      <div key={f.name} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{f.icon}</span>
                          <div>
                            <div className="text-xs text-white font-bold">{f.name}</div>
                            <div className={`text-[8px] font-black uppercase ${f.status === 'Ready' ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>{f.status}</div>
                          </div>
                        </div>
                        <Download size={14} className="text-gray-500 group-hover:text-white transition-colors" />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 bg-black/40 p-6 rounded-2xl border border-white/5">
                    <div className="flex justify-between text-[10px] text-gray-400 uppercase font-black tracking-widest">
                      <span>Оптимизация макета</span>
                      <span className="text-rose-400">85%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]"></div>
                    </div>
                    <div className="flex gap-4 pt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <span className="text-[8px] text-gray-500 uppercase font-bold">Шрифты внедрены</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <span className="text-[8px] text-gray-500 uppercase font-bold">Оглавление создано</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-56 h-80 bg-white rounded-sm shadow-[20px_20px_60px_rgba(0,0,0,0.5)] flex flex-col relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="h-20 bg-gray-100 border-b border-gray-200 flex items-center justify-center relative overflow-hidden">
                    <img src="https://picsum.photos/seed/book-cover/200/100" alt="Cover" className="absolute inset-0 w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
                    <div className="relative z-10 font-serif text-[10px] font-black text-gray-800 uppercase tracking-widest">Preview</div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                    <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                    <div className="h-1.5 bg-gray-200 rounded w-4/5"></div>
                    <div className="pt-4 space-y-2">
                      <div className="h-1 bg-gray-100 rounded w-full"></div>
                      <div className="h-1 bg-gray-100 rounded w-full"></div>
                      <div className="h-1 bg-gray-100 rounded w-2/3"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 text-[8px] font-mono text-gray-300">Page 1 of 342</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'legal-vault':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Юридический сейф</h2>
                <p className="text-gray-500">Цифровая крепость вашего авторского права</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Система автоматического депонирования фиксирует ваше авторство на каждом этапе работы. 
                Использование блокчейн-технологий гарантирует неизменность даты создания и содержания 
                вашей рукописи, что является весомым доказательством в любых спорах.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">Blockchain Verification</h4>
                  <p className="text-[10px] text-emerald-800">Каждая версия рукописи получает уникальный хэш, записываемый в публичный реестр для подтверждения первенства.</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">Copyright Registration</h4>
                  <p className="text-[10px] text-emerald-800">Автоматическая подготовка и подача заявок в международные органы регистрации авторских прав.</p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-950 p-10 rounded-3xl border border-emerald-900 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 text-emerald-400">
                <Lock size={160} />
              </div>
              <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-500 text-black rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.5)]"><ShieldCheck size={24} /></div>
                    <div>
                      <span className="text-lg font-bold text-white block">Статус защиты: Максимальный</span>
                      <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">All systems operational</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse delay-75"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse delay-150"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 space-y-6 relative group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-center relative z-10">
                      <span className="text-[10px] text-emerald-400 font-mono tracking-tighter">CERTIFICATE_ID: LBR-2026-99X</span>
                      <span className="px-2 py-0.5 bg-emerald-500 text-black text-[8px] font-black rounded uppercase">Verified</span>
                    </div>
                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-emerald-400">
                          <QrCode size={24} />
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] text-gray-500 uppercase font-black mb-1">Blockchain Hash</div>
                          <div className="text-[10px] text-white font-mono truncate">0x7a2f...9b4e1c8d...f2a0</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-[10px]">
                        <div>
                          <div className="text-gray-500 uppercase mb-1 font-black tracking-widest">Владелец</div>
                          <div className="text-white font-bold">anilimovegor@gmail.com</div>
                        </div>
                        <div>
                          <div className="text-gray-500 uppercase mb-1 font-black tracking-widest">Дата фиксации</div>
                          <div className="text-white font-bold">22 Марта 2026, 11:17</div>
                        </div>
                      </div>
                    </div>
                    <button className="w-full py-3 bg-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-colors relative z-10">Скачать сертификат</button>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 space-y-4">
                    <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Журнал безопасности</div>
                    <div className="space-y-3">
                      {[
                        { event: 'Новый снимок рукописи', time: '5 мин назад', status: 'Secured' },
                        { event: 'Проверка целостности', time: '1 час назад', status: 'Passed' },
                        { event: 'Синхронизация с узлом', time: '3 часа назад', status: 'Sync' }
                      ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-2 bg-black/20 rounded-lg border border-white/5">
                          <div>
                            <div className="text-[10px] text-white font-bold">{log.event}</div>
                            <div className="text-[8px] text-gray-500">{log.time}</div>
                          </div>
                          <span className="text-[8px] font-black text-emerald-500 uppercase">{log.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'contracts':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                <FileText size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Шаблоны контрактов</h2>
                <p className="text-gray-500">Юридическая база для ваших сделок</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Библиотека профессионально составленных юридических документов, адаптированных под нужды 
                современных авторов. Все шаблоны проверены юристами и включают пункты о цифровой дистрибуции, 
                аудио-правах и защите от ИИ-обучения.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold text-xs uppercase mb-1">Smart Contracts</h4>
                  <p className="text-[10px] text-blue-800">Автоматическое распределение роялти между соавторами и иллюстраторами через смарт-контракты.</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold text-xs uppercase mb-1">AI Clause Generator</h4>
                  <p className="text-[10px] text-blue-800">Интеллектуальный подбор условий договора на основе специфики вашей сделки.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Издательский договор', desc: 'Передача прав на печать и дистрибуцию', type: 'Premium', icon: <FileText /> },
                  { title: 'NDA для бета-ридеров', desc: 'О неразглашении сюжета и персонажей', type: 'Standard', icon: <ShieldCheck /> },
                  { title: 'Договор на перевод', desc: 'Для работы с зарубежными переводчиками', type: 'Premium', icon: <Globe /> },
                  { title: 'Лицензия на мерч', desc: 'Продажа атрибутики по мотивам книги', type: 'Custom', icon: <DollarSign /> },
                ].map(item => (
                  <div key={item.title} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div className="p-3 bg-gray-50 rounded-xl text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                        {item.icon}
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors"><Eye size={14} /></button>
                        <button className="p-2 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors"><Download size={14} /></button>
                      </div>
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-sm">{item.title}</h4>
                        <span className={`text-[6px] font-black uppercase px-1.5 py-0.5 rounded ${
                          item.type === 'Premium' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'
                        }`}>{item.type}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-tight">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'piracy':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Анти-Пиратство</h2>
                <p className="text-gray-500">Автоматизированный мониторинг и защита контента</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Наша система круглосуточно сканирует популярные пиратские библиотеки, торрент-трекеры 
                и социальные сети. При обнаружении нелегальной копии система автоматически формирует 
                и отправляет DMCA-жалобу хостинг-провайдеру и поисковым системам.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                  <h4 className="text-red-900 font-bold text-xs uppercase mb-1">Invisible Watermarking</h4>
                  <p className="text-[10px] text-red-800">Внедрение скрытых меток в текст, позволяющих вычислить источник утечки даже при копировании фрагментов.</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                  <h4 className="text-red-900 font-bold text-xs uppercase mb-1">Global Takedown Network</h4>
                  <p className="text-[10px] text-red-800">Прямая интеграция с юридическими отделами крупнейших платформ для мгновенного удаления контента.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/10 via-transparent to-transparent opacity-50"></div>
              <div className="bg-black/40 rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative z-10">
                <div className="bg-red-600 px-6 py-3 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Global Anti-Piracy Monitor</span>
                  </div>
                  <span className="text-[8px] font-mono text-white/60">Uptime: 99.9%</span>
                </div>
                <div className="p-8 space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Сканировано', val: '1.2M', sub: 'сайтов' },
                      { label: 'Угроз', val: '42', sub: 'обнаружено' },
                      { label: 'Удалено', val: '38', sub: 'копий' }
                    ].map(s => (
                      <div key={s.label} className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                        <div className="text-[8px] text-gray-500 uppercase font-black mb-1">{s.label}</div>
                        <div className="text-xl font-black text-white">{s.val}</div>
                        <div className="text-[6px] text-red-400 uppercase font-bold">{s.sub}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Последние инциденты</div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/20 group hover:bg-red-500/20 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-red-500 text-white rounded-lg"><AlertCircle size={16} /></div>
                          <div>
                            <div className="text-xs font-mono text-red-200">flibusta.is/b/742190</div>
                            <div className="text-[8px] text-red-400 uppercase font-bold">High Severity • Mirror detected</div>
                          </div>
                        </div>
                        <button className="px-3 py-1 bg-red-600 text-white text-[8px] font-black rounded uppercase">Send DMCA</button>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-emerald-500 text-black rounded-lg"><ShieldCheck size={16} /></div>
                          <div>
                            <div className="text-xs font-mono text-emerald-200">litres-mirror.net/off</div>
                            <div className="text-[8px] text-emerald-400 uppercase font-bold">Resolved • Content removed</div>
                          </div>
                        </div>
                        <span className="text-[8px] font-black text-emerald-500 uppercase">Success</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'reader-portal':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl">
                <Users size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Мост читателя</h2>
                <p className="text-gray-500">Прямая связь с вашей аудиторией</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Создайте собственное сообщество вокруг ваших книг. Мост читателя позволяет публиковать 
                главы в реальном времени, проводить голосования за развитие сюжета, собирать донаты 
                и общаться с фанатами в защищенном пространстве.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
                  <h4 className="text-pink-900 font-bold text-xs uppercase mb-1">Fan-fiction Sandbox</h4>
                  <p className="text-[10px] text-pink-800">Безопасная зона для творчества фанатов с возможностью официального признания лучших работ каноном.</p>
                </div>
                <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
                  <h4 className="text-pink-900 font-bold text-xs uppercase mb-1">Crowdfunding Integration</h4>
                  <p className="text-[10px] text-pink-800">Сбор средств на издание, аудиокнигу или мерч напрямую через платформу без посредников.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="flex gap-8">
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-2xl border border-gray-200 space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full -mr-16 -mt-16"></div>
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold">?</div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Активное голосование</span>
                        <h4 className="text-sm font-bold">Судьба персонажа: Глава 15</h4>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-[8px] font-black uppercase">
                      <Clock size={10} /> 14:22:05
                    </div>
                  </div>
                  <div className="space-y-4 relative z-10">
                    <p className="text-xs text-gray-600 font-medium">Кого пощадит дракон в следующей главе?</p>
                    <div className="space-y-3">
                      {[
                        { name: 'Рыцаря Эрика', votes: 68, color: 'bg-pink-500' },
                        { name: 'Принцессу Лию', votes: 32, color: 'bg-gray-400' }
                      ].map(opt => (
                        <div key={opt.name} className="group cursor-pointer">
                          <div className="flex justify-between text-[10px] font-bold mb-1 group-hover:text-pink-600 transition-colors">
                            <span>{opt.name}</span>
                            <span>{opt.votes}%</span>
                          </div>
                          <div className="relative h-12 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden flex items-center px-4">
                            <div className={`absolute inset-y-0 left-0 ${opt.color} opacity-10 transition-all duration-1000`} style={{ width: `${opt.votes}%` }}></div>
                            <div className={`absolute inset-y-0 left-0 ${opt.color} w-1 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                            <span className="relative z-10 text-xs font-bold text-gray-700">{opt.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="w-64 space-y-6">
                  <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 p-8 rounded-3xl text-white shadow-xl text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent)]"></div>
                    <div className="relative z-10">
                      <div className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-widest">Фонд поддержки</div>
                      <div className="text-3xl font-black mb-1">12,450 ₽</div>
                      <div className="text-[8px] uppercase font-bold opacity-80">Цель: 50,000 ₽ на аудиокнигу</div>
                      <div className="mt-4 h-1.5 bg-black/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-1/4 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-4">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Топ донатеров</div>
                    <div className="space-y-3">
                      {[
                        { name: 'Alex_G', amount: '5,000 ₽' },
                        { name: 'Elena_M', amount: '2,500 ₽' }
                      ].map((d, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-pink-100 rounded-full text-[8px] flex items-center justify-center font-bold text-pink-600">{d.name[0]}</div>
                            <span className="text-[10px] font-bold text-gray-700">{d.name}</span>
                          </div>
                          <span className="text-[10px] font-black text-emerald-600">{d.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'beta-tools':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-cyan-100 text-cyan-600 rounded-2xl">
                <Eye size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Бета-ридинг</h2>
                <p className="text-gray-500">Глубокая аналитика восприятия текста</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Управляйте процессом тестирования вашей книги. Приглашайте доверенных читателей, 
                отслеживайте их прогресс в реальном времени и получайте детальные отзывы по каждой 
                сцене. Система строит "тепловые карты", показывая, где читатели теряют интерес.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-100">
                  <h4 className="text-cyan-900 font-bold text-xs uppercase mb-1">Heatmaps of Engagement</h4>
                  <p className="text-[10px] text-cyan-800">Визуализация скорости чтения и задержек на определенных абзацах для выявления скучных мест.</p>
                </div>
                <div className="bg-cyan-50 p-4 rounded-xl border border-cyan-100">
                  <h4 className="text-cyan-900 font-bold text-xs uppercase mb-1">Structured Questionnaires</h4>
                  <p className="text-[10px] text-cyan-800">Автоматическая рассылка опросов после прочтения каждой главы для сбора конкретных данных.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xl flex flex-col h-[400px]">
                  <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center text-white"><Users size={16} /></div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Группа: Первопроходцы (12 чел.)</span>
                    </div>
                    <button className="px-3 py-1 bg-cyan-600 text-white text-[8px] font-black rounded uppercase">Пригласить</button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {[
                      { name: 'Алексей В.', progress: 100, mood: '🤩', lastSeen: '2 мин назад' },
                      { name: 'Мария К.', progress: 45, mood: '🤔', lastSeen: '1 час назад' },
                      { name: 'Иван С.', progress: 12, mood: '😴', lastSeen: 'Вчера' },
                      { name: 'Ольга П.', progress: 88, mood: '🔥', lastSeen: '10 мин назад' },
                    ].map(user => (
                      <div key={user.name} className="flex items-center gap-6 group cursor-pointer">
                        <div className="w-12 h-12 bg-cyan-100 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">{user.mood}</div>
                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-end">
                            <div>
                              <div className="text-xs font-bold text-gray-800">{user.name}</div>
                              <div className="text-[8px] text-gray-400 font-bold uppercase tracking-tighter">{user.lastSeen}</div>
                            </div>
                            <span className="text-xs font-black text-cyan-600">{user.progress}%</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all duration-1000" style={{ width: `${user.progress}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-2xl flex flex-col">
                  <div className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-6">Тепловая карта главы 14</div>
                  <div className="flex-1 space-y-4">
                    {[
                      { label: 'Интерес', val: 92, color: 'bg-emerald-500' },
                      { label: 'Сложность', val: 15, color: 'bg-blue-500' },
                      { label: 'Скука', val: 8, color: 'bg-rose-500' }
                    ].map(stat => (
                      <div key={stat.label} className="space-y-2">
                        <div className="flex justify-between text-[8px] uppercase font-black tracking-widest opacity-60">
                          <span>{stat.label}</span>
                          <span>{stat.val}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${stat.color} shadow-[0_0_10px_rgba(255,255,255,0.1)]`} style={{ width: `${stat.val}%` }}></div>
                        </div>
                      </div>
                    ))}
                    <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                      <div className="text-[10px] font-black uppercase opacity-40 tracking-widest">Критические точки</div>
                      <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20">
                        <p className="text-[8px] text-rose-200 leading-tight">"3 читателя остановились на описании обеда. Слишком затянуто?"</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'interactive':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
                <QrCode size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">QR-коды и Интерактив</h2>
                <p className="text-gray-500">Оживите вашу бумажную книгу</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Превратите статичные страницы в мультимедийный опыт. Генерируйте QR-коды для вставки в печатную 
                книгу, которые ведут на аудио-комментарии автора, саундтреки к сценам, 3D-модели персонажей 
                или секретные главы.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                  <h4 className="text-orange-900 font-bold text-xs uppercase mb-1">Dynamic Redirects</h4>
                  <p className="text-[10px] text-orange-800">Возможность менять содержимое по ссылке QR-кода даже после того, как книга уже напечатана.</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                  <h4 className="text-orange-900 font-bold text-xs uppercase mb-1">Scan Analytics</h4>
                  <p className="text-[10px] text-orange-800">Подробная статистика сканирований: география, время и популярность различных интерактивных вставок.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent opacity-50"></div>
              <div className="flex gap-12 items-center">
                <div className="w-48 h-48 bg-white p-4 rounded-3xl shadow-[0_0_50px_rgba(249,115,22,0.3)] relative group cursor-pointer">
                  <div className="absolute inset-0 bg-orange-500 opacity-0 group-hover:opacity-5 transition-opacity rounded-3xl"></div>
                  <QrCode size={160} className="text-gray-900" />
                  <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-xl shadow-lg">
                    <Zap size={16} />
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
                    <div className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Настройка ссылки</div>
                    <div className="flex gap-4">
                      <div className="flex-1 bg-black/40 border border-white/5 p-3 rounded-xl text-[10px] text-gray-400 font-mono">
                        https://neuro-writer.io/x/rt42-99
                      </div>
                      <button className="px-4 py-2 bg-orange-600 text-white text-[10px] font-black rounded-xl uppercase">Edit</button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="text-[8px] text-gray-500 uppercase font-black mb-1">Тип контента</div>
                        <div className="text-xs text-white font-bold">Audio Commentary</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="text-[8px] text-gray-500 uppercase font-black mb-1">Сканирований</div>
                        <div className="text-xs text-white font-bold">1,248</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 w-3/4"></div>
                    </div>
                    <span className="text-[8px] font-black text-orange-400 uppercase">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'codex-forge':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                <BookOpen size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Кузница кодекса</h2>
                <p className="text-gray-500">Ваша личная Википедия проекта</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Централизованное хранилище всех знаний о вашем мире. Кузница кодекса автоматически 
                связывает упоминания персонажей, локаций и терминов в тексте с их описаниями в базе знаний, 
                помогая поддерживать внутреннюю непротиворечивость.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <h4 className="text-amber-900 font-bold text-xs uppercase mb-1">Auto-linking</h4>
                  <p className="text-[10px] text-amber-800">Автоматическое создание гиперссылок в редакторе на соответствующие статьи кодекса.</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <h4 className="text-amber-900 font-bold text-xs uppercase mb-1">Consistency Checker</h4>
                  <p className="text-[10px] text-amber-800">ИИ-мониторинг текста на предмет противоречий с установленными фактами кодекса (например, изменение цвета глаз персонажа).</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-8 rounded-3xl border border-amber-200 shadow-inner">
              <div className="flex gap-8">
                <div className="w-64 space-y-3">
                  <div className="text-[10px] font-black text-amber-800 uppercase tracking-widest px-2">Категории</div>
                  {[
                    { name: 'Персонажи', count: 42, active: true },
                    { name: 'Локации', count: 18, active: false },
                    { name: 'Артефакты', count: 7, active: false },
                    { name: 'Хронология', count: 1, active: false }
                  ].map(cat => (
                    <div key={cat.name} className={`flex justify-between items-center p-3 rounded-xl cursor-pointer transition-all ${
                      cat.active ? 'bg-amber-600 text-white shadow-lg' : 'bg-white text-amber-900 hover:bg-amber-100'
                    }`}>
                      <span className="text-xs font-bold">{cat.name}</span>
                      <span className={`text-[10px] font-black ${cat.active ? 'opacity-60' : 'text-amber-400'}`}>{cat.count}</span>
                    </div>
                  ))}
                </div>
                <div className="flex-1 bg-white rounded-2xl border border-amber-200 shadow-xl overflow-hidden flex flex-col">
                  <div className="p-6 bg-amber-50/50 border-b border-amber-100 flex justify-between items-center">
                    <h4 className="font-bold text-amber-900">Лорд Валтор</h4>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-amber-100 rounded-lg text-amber-600 transition-colors"><Edit size={14} /></button>
                      <button className="p-2 hover:bg-amber-100 rounded-lg text-amber-600 transition-colors"><Share2 size={14} /></button>
                    </div>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex gap-6">
                      <div className="w-24 h-24 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 overflow-hidden border-2 border-white shadow-md">
                        <img src="https://picsum.photos/seed/character/100/100" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Краткое описание</div>
                        <p className="text-xs text-gray-600 leading-relaxed">Верховный маг северных земель, хранитель ледяного пламени. Известен своей суровостью и преданностью ордену.</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <div className="text-[8px] text-amber-400 uppercase font-black mb-1">Связанные локации</div>
                        <div className="text-[10px] font-bold text-amber-900">Цитадель Льда, Долина Ветров</div>
                      </div>
                      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <div className="text-[8px] text-amber-400 uppercase font-black mb-1">Первое появление</div>
                        <div className="text-[10px] font-bold text-amber-900">Глава 3: Тень Севера</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 text-gray-600 rounded-2xl">
                <Settings size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Настройки</h2>
                <p className="text-gray-500">Персонализация рабочего пространства</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Гибкая настройка интерфейса, горячих клавиш и интеграций. Выберите тему оформления, 
                настройте частоту автосохранения и подключите внешние сервисы (Google Drive, Dropbox, 
                Telegram) для уведомлений и бэкапов.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h4 className="text-gray-900 font-bold text-xs uppercase mb-1">Cloud Sync</h4>
                  <p className="text-[10px] text-gray-600">Мгновенная синхронизация между всеми вашими устройствами с поддержкой оффлайн-режима.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h4 className="text-gray-900 font-bold text-xs uppercase mb-1">Custom Shortcuts</h4>
                  <p className="text-[10px] text-gray-600">Создайте свою систему горячих клавиш для ускорения работы с текстом и навигации по модулям.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
              <div className="max-w-md mx-auto space-y-8">
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Внешний вид</div>
                  <div className="grid grid-cols-3 gap-4">
                    {['Light', 'Dark', 'Cyber'].map(theme => (
                      <div key={theme} className={`p-4 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                        theme === 'Dark' ? 'bg-gray-900 border-indigo-500 text-white shadow-lg' : 'bg-gray-50 border-transparent text-gray-400 hover:bg-gray-100'
                      }`}>
                        <div className="text-[10px] font-black uppercase">{theme}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Автосохранение</div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Zap size={16} /></div>
                      <span className="text-xs font-bold text-gray-700">Каждые 30 секунд</span>
                    </div>
                    <div className="w-10 h-5 bg-indigo-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Интеграции</div>
                  <div className="flex gap-4">
                    {['Google', 'Dropbox', 'Telegram'].map(service => (
                      <div key={service} className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all cursor-pointer">
                        <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                        <span className="text-[10px] font-bold text-gray-600">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'story-branches':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
                <GitBranch size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Ветвление сюжета</h2>
                <p className="text-gray-500">Управление вариантами развития событий</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Экспериментируйте с сюжетом без риска потерять основной текст. Создавайте альтернативные 
                ветки развития событий, сравнивайте их между собой и легко объединяйте лучшие идеи 
                с основной рукописью. Идеально для интерактивных книг и поиска лучшей концовки.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                  <h4 className="text-purple-900 font-bold text-xs uppercase mb-1">Parallel Timelines</h4>
                  <p className="text-[10px] text-purple-800">Визуальное сравнение двух веток сюжета бок о бок с подсветкой различий в тексте и судьбах персонажей.</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                  <h4 className="text-purple-900 font-bold text-xs uppercase mb-1">Smart Merge</h4>
                  <p className="text-[10px] text-purple-800">Интеллектуальное слияние веток, которое автоматически обновляет кодекс и связи персонажей.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent opacity-50"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-full max-w-2xl space-y-12">
                  <div className="flex justify-center">
                    <div className="bg-purple-600 p-4 rounded-2xl text-white font-bold shadow-[0_0_30px_rgba(147,51,234,0.5)] relative z-20">
                      Начало: Глава 10
                    </div>
                  </div>
                  <div className="relative h-40">
                    <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                      <path d="M 50% 0 L 50% 40 L 20% 80 L 20% 120" stroke="white" strokeWidth="2" fill="none" className="opacity-20" />
                      <path d="M 50% 0 L 50% 40 L 80% 80 L 80% 120" stroke="#9333ea" strokeWidth="3" fill="none" />
                    </svg>
                    <div className="absolute left-[10%] top-[120px] bg-white/5 border border-white/10 p-4 rounded-xl w-40 group hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="text-[8px] text-gray-500 uppercase font-black mb-1">Ветка A</div>
                      <div className="text-[10px] text-white font-bold">Герой уходит</div>
                      <div className="mt-2 flex gap-1">
                        <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="absolute right-[10%] top-[120px] bg-purple-900/40 border border-purple-500/50 p-4 rounded-xl w-40 shadow-[0_0_20px_rgba(147,51,234,0.2)] group hover:bg-purple-900/60 transition-colors cursor-pointer">
                      <div className="text-[8px] text-purple-400 uppercase font-black mb-1">Ветка B (Активная)</div>
                      <div className="text-[10px] text-white font-bold">Герой остается</div>
                      <div className="mt-2 flex gap-1">
                        <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                        <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                        <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'story-graph':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                <Network size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Граф сюжета</h2>
                <p className="text-gray-500">Визуальная карта вашей истории</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Интерактивная карта всех сюжетных линий, персонажей и их взаимосвязей. Граф сюжета 
                позволяет увидеть структуру произведения целиком, выявить логические дыры и 
                проанализировать темп повествования через визуализацию интенсивности событий.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">Character Arc Tracking</h4>
                  <p className="text-[10px] text-indigo-800">Визуализация развития персонажей на протяжении всей книги с привязкой к ключевым сценам.</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">Narrative Flow Analysis</h4>
                  <p className="text-[10px] text-indigo-800">Автоматическое определение кульминаций, развязок и экспозиций на основе плотности событий в графе.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden relative h-[400px]">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="relative w-full h-full">
                  {[
                    { x: '20%', y: '30%', size: 40, label: 'Экспозиция', color: 'bg-indigo-500' },
                    { x: '40%', y: '60%', size: 60, label: 'Завязка', color: 'bg-purple-500' },
                    { x: '60%', y: '20%', size: 30, label: 'Встреча', color: 'bg-blue-500' },
                    { x: '80%', y: '50%', size: 80, label: 'Кульминация', color: 'bg-rose-500' },
                  ].map((node, i) => (
                    <div key={i} className="absolute group cursor-pointer" style={{ left: node.x, top: node.y }}>
                      <div className={`rounded-full ${node.color} shadow-[0_0_30px_rgba(255,255,255,0.2)] group-hover:scale-125 transition-transform duration-500`} style={{ width: node.size, height: node.size }}></div>
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span className="text-[10px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{node.label}</span>
                      </div>
                    </div>
                  ))}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                    <line x1="20%" y1="30%" x2="40%" y2="60%" stroke="white" strokeWidth="1" />
                    <line x1="40%" y1="60%" x2="60%" y2="20%" stroke="white" strokeWidth="1" />
                    <line x1="60%" y1="20%" x2="80%" y2="50%" stroke="white" strokeWidth="1" />
                    <line x1="40%" y1="60%" x2="80%" y2="50%" stroke="white" strokeWidth="1" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <div className="text-[8px] text-gray-400 uppercase font-black mb-2">Легенда графа</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                    <span className="text-[8px] text-white uppercase font-bold">Высокое напряжение</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-[8px] text-white uppercase font-bold">Развитие сюжета</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'library3d':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <Box size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">3D-Библиотека</h2>
                <p className="text-gray-500">Визуализация мира в трех измерениях</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Создавайте и храните 3D-модели ваших персонажей, предметов и локаций. Интегрируйте их 
                в интерактивные версии книг или используйте как референсы для художников. Поддержка 
                всех популярных форматов (OBJ, GLB, FBX) и встроенный просмотрщик.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">AI 3D Generator</h4>
                  <p className="text-[10px] text-emerald-800">Генерация простых 3D-моделей на основе текстового описания или 2D-эскизов.</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="text-emerald-900 font-bold text-xs uppercase mb-1">AR Preview</h4>
                  <p className="text-[10px] text-emerald-800">Просмотр моделей в дополненной реальности через мобильное приложение Neuro-Writer.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden relative group h-[400px]">
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
                    <Box size={120} className="text-emerald-500/40 relative z-10 animate-bounce" />
                  </div>
                  <div className="absolute top-6 left-6 flex gap-2">
                    <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-[8px] font-black rounded uppercase backdrop-blur-md transition-colors">Rotate</button>
                    <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-[8px] font-black rounded uppercase backdrop-blur-md transition-colors">Scale</button>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="space-y-1">
                      <div className="text-[10px] font-black text-white uppercase tracking-widest">Меч Истины</div>
                      <div className="text-[8px] text-emerald-400 font-mono">Vertices: 12,402 • Polygons: 24,804</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="p-2 bg-white/10 rounded-lg text-white"><Maximize size={14} /></div>
                      <div className="p-2 bg-emerald-600 rounded-lg text-white shadow-lg"><Download size={14} /></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Недавние модели</div>
                  {[
                    { name: 'Тронный зал', type: 'Environment', size: '42 MB' },
                    { name: 'Дракон (Low Poly)', type: 'Character', size: '12 MB' },
                    { name: 'Амулет Солнца', type: 'Prop', size: '2.4 MB' },
                  ].map(model => (
                    <div key={model.name} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                          <Box size={20} />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold text-gray-800">{model.name}</div>
                          <div className="flex justify-between items-center">
                            <span className="text-[8px] text-gray-400 font-bold uppercase">{model.type}</span>
                            <span className="text-[8px] text-emerald-600 font-black">{model.size}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'market-optimizer':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                <BarChart3 size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Маркетинг</h2>
                <p className="text-gray-500">Предсказательная аналитика и стратегия продвижения</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <p>
                Используйте мощь данных для успеха вашей книги. Система анализирует текущие тренды рынка, 
                помогает определить идеальную целевую аудиторию, тестирует варианты обложек и аннотаций 
                с помощью ИИ, а также автоматически генерирует профессиональный пресс-кит.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">AI Trend Analysis</h4>
                  <p className="text-[10px] text-indigo-800">Мониторинг популярности жанров и тем в реальном времени для выбора оптимального времени публикации.</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="text-indigo-900 font-bold text-xs uppercase mb-1">Cover A/B Testing</h4>
                  <p className="text-[10px] text-indigo-800">Виртуальное тестирование обложек на фокус-группе ИИ-агентов для прогнозирования CTR.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl border border-gray-200 shadow-inner">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-200 space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16"></div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 relative z-10">Прогноз успеха</div>
                  <div className="flex items-center justify-center relative h-40 z-10">
                    <svg className="w-40 h-40 transform -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-gray-100" />
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="16" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * 0.15} className="text-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.3)]" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-gray-900">85%</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Match Score</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div className="p-3 bg-indigo-50 rounded-xl text-center border border-indigo-100">
                      <div className="text-sm font-bold text-indigo-600">YA Fantasy</div>
                      <div className="text-[8px] uppercase text-gray-400 font-black">Жанр</div>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-xl text-center border border-emerald-100">
                      <div className="text-sm font-bold text-emerald-600">High</div>
                      <div className="text-[8px] uppercase text-gray-400 font-black">Тренд</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg space-y-4">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Целевая аудитория</div>
                    <div className="space-y-4">
                      {[
                        { label: '18-24 года', val: 65 },
                        { label: 'Любители магии', val: 88 },
                        { label: 'Читатели Kindle', val: 42 }
                      ].map(s => (
                        <div key={s.label} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold text-gray-700">
                            <span>{s.label}</span>
                            <span>{s.val}%</span>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: `${s.val}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-indigo-700 transition-colors">Сгенерировать пресс-кит</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'libron':
        return (
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-indigo-100 text-indigo-600 rounded-3xl">
                <Globe size={40} />
              </div>
              <div>
                <h2 className="text-4xl font-bold">Браузер Libron</h2>
                <p className="text-gray-500">Интеллектуальный веб-движок для глубокого исследования</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
                <Zap className="text-indigo-600 mb-4" size={24} />
                <h4 className="font-bold mb-2">Split-Screen</h4>
                <p className="text-sm text-gray-600">Исследуйте интернет, не закрывая редактор. Браузер открывается в правой части экрана.</p>
              </div>
              <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100">
                <Scissors className="text-amber-600 mb-4" size={24} />
                <h4 className="font-bold mb-2">Web-Clipping</h4>
                <p className="text-sm text-gray-600">Захватывайте статьи, изображения и цитаты одним кликом напрямую в базу данных проекта.</p>
              </div>
              <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                <Shield className="text-emerald-600 mb-4" size={24} />
                <h4 className="font-bold mb-2">Sandbox Security</h4>
                <p className="text-sm text-gray-600">Полная изоляция сессии и блокировка рекламы на уровне ядра для вашей безопасности.</p>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none">
              <h3>Интеллектуальные функции</h3>
              <ul>
                <li><strong>Semantic Search:</strong> Поиск по смыслу, понимающий контекст вашей книги.</li>
                <li><strong>Auto-Citation:</strong> Автоматическое создание сносок при копировании текста.</li>
                <li><strong>Fact Checker:</strong> ИИ-анализ достоверности информации на лету.</li>
                <li><strong>Summarization:</strong> Сжатие длинных статей в 5 ключевых тезисов.</li>
              </ul>
            </div>

            <div className="bg-gray-900 p-8 rounded-[40px] border border-gray-800 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Globe size={120} />
              </div>
              <div className="relative z-10">
                <h4 className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-4">Libron Engine v2.0</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Ad-Block Extreme</span>
                    <span className="text-emerald-400">Active</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>RAM Isolation</span>
                    <span className="text-emerald-400">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>GPU Acceleration</span>
                    <span className="text-emerald-400">120 FPS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">{sections.find(s => s.id === activeSection)?.title}</h2>
            <p className="text-gray-600">Документация для данного раздела находится в разработке.</p>
            <div className="bg-gray-50 p-10 rounded-2xl border border-dashed border-gray-300 text-center text-gray-400">
              <FileText size={48} className="mx-auto mb-4 opacity-20" />
              <p>Раздел наполняется...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex bg-white">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 bg-gray-50 overflow-y-auto">
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-gray-50 z-10">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Book className="text-indigo-600" />
            Документация
          </h1>
          <p className="text-xs text-gray-500 mt-1">Полное руководство по Librarium</p>
        </div>
        <div className="p-4 space-y-1">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <section.icon size={18} />
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
