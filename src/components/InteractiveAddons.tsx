import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, Plus, Search, Link as LinkIcon, Download, Copy, ExternalLink, Trash2 } from 'lucide-react';

interface QRCodeData {
  id: string;
  title: string;
  url: string;
  scans: number;
  createdAt: string;
  type: 'audio' | 'video' | 'map' | 'character';
}

export default function InteractiveAddons() {
  const [qrcodes, setQRCodes] = useState<QRCodeData[]>([
    { id: '1', title: 'Карта Вестероса', url: 'https://librarium.app/maps/westeros', scans: 1245, createdAt: '2026-01-15', type: 'map' },
    { id: '2', title: 'Саундтрек: Битва', url: 'https://librarium.app/audio/battle', scans: 890, createdAt: '2026-02-01', type: 'audio' },
    { id: '3', title: 'Досье: Джон Сноу', url: 'https://librarium.app/chars/jon', scans: 560, createdAt: '2026-03-10', type: 'character' },
  ]);
  const [search, setSearch] = useState('');

  const filteredQRCodes = qrcodes.filter(qr => 
    qr.title.toLowerCase().includes(search.toLowerCase()) || 
    qr.url.toLowerCase().includes(search.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'map': return '🗺️';
      case 'audio': return '🎵';
      case 'video': return '🎬';
      case 'character': return '👤';
      default: return '🔗';
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <QrCode size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Интерактивные дополнения</h2>
            <p className="text-xs text-gray-400 italic">Генерация QR-кодов для печатных изданий</p>
          </div>
        </div>
        <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
          <Plus size={18} />
          Создать QR-код
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по названию или ссылке..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-lg shadow-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQRCodes.map(qr => (
              <motion.div 
                key={qr.id}
                layout
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm relative group hover:shadow-md transition-shadow"
              >
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><Copy size={16}/></button>
                  <button 
                    onClick={() => setQRCodes(qrcodes.filter(q => q.id !== qr.id))}
                    className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                  ><Trash2 size={16}/></button>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gray-100 p-4 rounded-2xl text-4xl flex items-center justify-center w-20 h-20 border border-gray-200">
                    <QrCode size={40} className="text-gray-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight flex items-center gap-2">
                      {getTypeIcon(qr.type)} {qr.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                      <LinkIcon size={12}/> <span className="truncate max-w-[150px]">{qr.url}</span>
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-xl text-center border border-gray-100">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Сканирований</p>
                    <p className="text-xl font-bold text-[#5A5A40]">{qr.scans}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl text-center border border-gray-100">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Создан</p>
                    <p className="text-sm font-medium text-gray-700 mt-1">{qr.createdAt}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-[#5A5A40] text-white py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#4A4A30] transition-colors">
                    <Download size={16} /> Скачать SVG
                  </button>
                  <a href={qr.url} target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-gray-600 p-2 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          {filteredQRCodes.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <QrCode size={48} className="mx-auto mb-4 opacity-20" />
              <p>QR-коды не найдены</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
