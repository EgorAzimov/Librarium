import React, { useState } from 'react';
import { ShieldAlert, Search, AlertTriangle, CheckCircle, ExternalLink, Trash2 } from 'lucide-react';

interface Alert {
  id: string;
  url: string;
  bookTitle: string;
  status: 'pending' | 'resolved' | 'investigating';
  dateFound: string;
  confidence: number;
}

export default function PiracyMonitor() {
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: '1', url: 'https://free-books-online.net/read/123', bookTitle: 'Хроники Эйгона', status: 'pending', dateFound: '2026-03-20', confidence: 98 },
    { id: '2', url: 'https://vk.com/wall-12345_678', bookTitle: 'Тень Дракона', status: 'investigating', dateFound: '2026-03-21', confidence: 85 },
    { id: '3', url: 'https://t.me/pirate_library/999', bookTitle: 'Хроники Эйгона', status: 'resolved', dateFound: '2026-03-15', confidence: 100 },
  ]);
  const [search, setSearch] = useState('');

  const filteredAlerts = alerts.filter(a => 
    a.bookTitle.toLowerCase().includes(search.toLowerCase()) || 
    a.url.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-100 text-red-700 border-red-200';
      case 'investigating': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Требует внимания';
      case 'investigating': return 'В процессе';
      case 'resolved': return 'Удалено';
      default: return status;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 p-2.5 rounded-2xl text-white shadow-lg shadow-red-600/20">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Анти-Пиратство</h2>
            <p className="text-xs text-gray-400 italic">Мониторинг нелегального распространения</p>
          </div>
        </div>
        <button className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-red-700 transition-colors shadow-md">
          <Search size={18} />
          Запустить сканирование
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-red-100 p-4 rounded-2xl text-red-600"><AlertTriangle size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Новых угроз</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600"><Search size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">В обработке DMCA</p>
                <p className="text-3xl font-bold text-gray-900">5</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-2xl text-green-600"><CheckCircle size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Успешно удалено</p>
                <p className="text-3xl font-bold text-gray-900">148</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по URL или названию книги..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-red-500/20 text-lg shadow-sm"
            />
          </div>

          <div className="bg-white rounded-3xl border border-[#5A5A40]/10 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
                  <th className="p-4 pl-6">Найдено</th>
                  <th className="p-4">Произведение</th>
                  <th className="p-4">URL Источника</th>
                  <th className="p-4">Уверенность</th>
                  <th className="p-4">Статус</th>
                  <th className="p-4 pr-6 text-right">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map(alert => (
                  <tr key={alert.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 pl-6 text-sm text-gray-600">{alert.dateFound}</td>
                    <td className="p-4 font-medium text-gray-900">{alert.bookTitle}</td>
                    <td className="p-4">
                      <a href={alert.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 text-sm max-w-[250px] truncate">
                        {alert.url} <ExternalLink size={12}/>
                      </a>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div className={`h-2 rounded-full ${alert.confidence > 90 ? 'bg-red-500' : 'bg-yellow-500'}`} style={{ width: `${alert.confidence}%` }}></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600">{alert.confidence}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(alert.status)}`}>
                        {getStatusText(alert.status)}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      {alert.status !== 'resolved' && (
                        <button className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors mr-2">
                          Отправить DMCA
                        </button>
                      )}
                      <button 
                        onClick={() => setAlerts(alerts.filter(a => a.id !== alert.id))}
                        className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={16}/>
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredAlerts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-gray-400">
                      <ShieldAlert size={48} className="mx-auto mb-4 opacity-20" />
                      <p>Угроз не найдено</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
