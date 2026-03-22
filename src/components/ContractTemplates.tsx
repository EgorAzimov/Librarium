import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileSignature, Search, Download, FileText, Plus, Eye } from 'lucide-react';

interface Template {
  id: string;
  title: string;
  category: string;
  description: string;
  lastUpdated: string;
}

export default function ContractTemplates() {
  const [templates] = useState<Template[]>([
    { id: '1', title: 'Договор авторского заказа', category: 'Издательство', description: 'Стандартный договор на написание книги по заказу издательства с передачей исключительных прав.', lastUpdated: '12.05.2025' },
    { id: '2', title: 'Лицензионный договор (Аудиокнига)', category: 'Аудио', description: 'Передача неисключительных прав на создание и распространение аудиоверсии произведения.', lastUpdated: '03.08.2025' },
    { id: '3', title: 'Соглашение о конфиденциальности (NDA)', category: 'Бета-ридинг', description: 'Договор о неразглашении сюжета и деталей рукописи до официального релиза.', lastUpdated: '21.01.2026' },
    { id: '4', title: 'Договор с иллюстратором', category: 'Арт', description: 'Заказ на создание обложки и внутренних иллюстраций с отчуждением прав.', lastUpdated: '15.11.2025' },
  ]);
  const [search, setSearch] = useState('');

  const filteredTemplates = templates.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <FileSignature size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Библиотека контрактов</h2>
            <p className="text-xs text-gray-400 italic">Шаблоны юридических документов</p>
          </div>
        </div>
        <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
          <Plus size={18} />
          Создать свой шаблон
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по шаблонам..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-lg shadow-sm"
            />
          </div>

          <div className="grid gap-4">
            {filteredTemplates.map(template => (
              <motion.div 
                key={template.id}
                layout
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-start gap-6 group hover:border-[#5A5A40]/30 transition-colors"
              >
                <div className="bg-[#5A5A40]/5 p-4 rounded-2xl text-[#5A5A40] shrink-0">
                  <FileText size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{template.title}</h3>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">{template.category}</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">{template.description}</p>
                  <div className="text-xs text-gray-400">Обновлено: {template.lastUpdated}</div>
                </div>
                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl text-sm font-medium transition-colors">
                    <Eye size={16} /> Просмотр
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A30] text-white rounded-xl text-sm font-medium transition-colors">
                    <Download size={16} /> Скачать .docx
                  </button>
                </div>
              </motion.div>
            ))}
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
