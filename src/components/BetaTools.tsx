import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Search, MessageSquare, CheckCircle, Clock, Plus, Star } from 'lucide-react';

interface BetaReader {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'invited' | 'completed';
  progress: number;
  feedbackCount: number;
  rating: number;
}

export default function BetaTools() {
  const [readers] = useState<BetaReader[]>([
    { id: '1', name: 'Анна Смирнова', email: 'anna@example.com', status: 'active', progress: 45, feedbackCount: 12, rating: 5 },
    { id: '2', name: 'Иван Петров', email: 'ivan@example.com', status: 'invited', progress: 0, feedbackCount: 0, rating: 0 },
    { id: '3', name: 'Елена Соколова', email: 'elena@example.com', status: 'completed', progress: 100, feedbackCount: 34, rating: 4 },
  ]);
  const [search, setSearch] = useState('');

  const filteredReaders = readers.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) || 
    r.email.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'invited': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Читает';
      case 'invited': return 'Приглашен';
      case 'completed': return 'Завершил';
      default: return status;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Бета-ридинг</h2>
            <p className="text-xs text-gray-400 italic">Управление тестировщиками и отзывами</p>
          </div>
        </div>
        <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
          <Plus size={18} />
          Пригласить ридера
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><Users size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Всего ридеров</p>
                <p className="text-3xl font-bold text-gray-900">{readers.length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-2xl text-green-600"><CheckCircle size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Завершили</p>
                <p className="text-3xl font-bold text-gray-900">{readers.filter(r => r.status === 'completed').length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600"><Clock size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">В процессе</p>
                <p className="text-3xl font-bold text-gray-900">{readers.filter(r => r.status === 'active').length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-purple-100 p-4 rounded-2xl text-purple-600"><MessageSquare size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Всего отзывов</p>
                <p className="text-3xl font-bold text-gray-900">{readers.reduce((acc, r) => acc + r.feedbackCount, 0)}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по имени или email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-lg shadow-sm"
            />
          </div>

          <div className="grid gap-4">
            {filteredReaders.map(reader => (
              <motion.div 
                key={reader.id}
                layout
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center justify-between group hover:border-[#5A5A40]/30 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${reader.name}`} 
                    alt={reader.name} 
                    className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{reader.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{reader.email}</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(reader.status)}`}>
                      {getStatusText(reader.status)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-12">
                  <div className="w-48">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Прогресс</span>
                      <span>{reader.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="bg-[#5A5A40] h-2 rounded-full" style={{ width: `${reader.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">{reader.feedbackCount}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Отзывов</p>
                  </div>

                  <div className="flex gap-1 text-yellow-400">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} fill={star <= reader.rating ? 'currentColor' : 'none'} className={star <= reader.rating ? '' : 'text-gray-300'} />
                    ))}
                  </div>

                  <button className="opacity-0 group-hover:opacity-100 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-[#5A5A40] rounded-xl text-sm font-medium transition-all">
                    Подробнее
                  </button>
                </div>
              </motion.div>
            ))}
            {filteredReaders.length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <Users size={48} className="mx-auto mb-4 opacity-20" />
                <p>Ридеры не найдены</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
