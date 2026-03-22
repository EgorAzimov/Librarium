import React, { useState } from 'react';
import { FileSignature, Plus, Search, FileText, Download, Eye, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface ContractTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

export default function ContractsTool() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const templates: ContractTemplate[] = [
    { id: '1', title: 'Договор с издательством (Стандартный)', description: 'Базовый договор на передачу исключительных прав на издание книги.', category: 'publishing', tags: ['издательство', 'права', 'роялти'] },
    { id: '2', title: 'Договор с бета-ридером (NDA)', description: 'Соглашение о неразглашении конфиденциальной информации до публикации книги.', category: 'nda', tags: ['бета-ридер', 'nda', 'конфиденциальность'] },
    { id: '3', title: 'Договор с иллюстратором', description: 'Договор авторского заказа на создание иллюстраций и обложки.', category: 'freelance', tags: ['иллюстратор', 'обложка', 'арт'] },
    { id: '4', title: 'Договор с соавтором', description: 'Соглашение о совместном создании произведения и распределении доходов.', category: 'coauthor', tags: ['соавторство', 'доходы', 'права'] },
    { id: '5', title: 'Лицензионный договор (Аудиокнига)', description: 'Передача прав на создание и распространение аудиоверсии произведения.', category: 'audio', tags: ['аудиокнига', 'лицензия', 'озвучка'] },
    { id: '6', title: 'Договор на экранизацию (Опцион)', description: 'Опционный договор на право создания сценария и экранизации.', category: 'film', tags: ['экранизация', 'кино', 'опцион'] },
  ];

  const categories = [
    { id: 'all', label: 'Все шаблоны' },
    { id: 'publishing', label: 'Издательство' },
    { id: 'nda', label: 'NDA' },
    { id: 'freelance', label: 'Фриланс' },
    { id: 'coauthor', label: 'Соавторство' },
    { id: 'audio', label: 'Аудио/Кино' },
  ];

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || t.category === activeCategory || (activeCategory === 'audio' && (t.category === 'audio' || t.category === 'film'));
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <FileSignature size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Библиотека контрактов</h2>
            <p className="text-xs text-gray-400 italic">Шаблоны юридических документов для писателей</p>
          </div>
        </div>
        <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
          <Plus size={18} />
          Создать свой шаблон
        </button>
      </header>

      <div className="flex-1 p-8 flex gap-8 overflow-hidden">
        {/* Sidebar Categories */}
        <div className="w-64 shrink-0 flex flex-col gap-2">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2 px-4">Категории</h3>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${activeCategory === cat.id ? 'bg-white text-[#5A5A40] shadow-sm border border-[#5A5A40]/10' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {cat.label}
            </button>
          ))}
          
          <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <ShieldCheck className="text-blue-500 mb-4" size={32} />
            <h4 className="font-bold text-blue-900 mb-2">Юридическая проверка</h4>
            <p className="text-xs text-blue-700 leading-relaxed">Все шаблоны составлены профессиональными юристами в сфере авторского права. Однако мы рекомендуем консультироваться с вашим личным юристом перед подписанием.</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по шаблонам, тегам или описанию..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-3xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-lg shadow-sm"
            />
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTemplates.map(template => (
                <motion.div 
                  key={template.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gray-50 p-3 rounded-2xl text-gray-500">
                      <FileText size={24} />
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-[#5A5A40] hover:bg-gray-50 rounded-xl transition-colors" title="Предпросмотр">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-[#5A5A40] hover:bg-gray-50 rounded-xl transition-colors" title="Скачать DOCX">
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 leading-tight">{template.title}</h3>
                  <p className="text-sm text-gray-500 mb-4 flex-1">{template.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {template.tags.map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {filteredTemplates.length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <FileSignature size={48} className="mx-auto mb-4 opacity-20" />
                <p>Шаблоны не найдены</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
