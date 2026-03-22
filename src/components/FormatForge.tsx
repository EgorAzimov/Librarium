import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileDown, Settings2, Smartphone, BookOpen, Monitor, Printer, FileText, FileCode2, Layers, CheckCircle, Loader2, Upload } from 'lucide-react';

export default function FormatForge() {
  const [selectedDevice, setSelectedDevice] = useState('kindle');
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['epub']);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [converted, setConverted] = useState(false);

  const devices = [
    { id: 'kindle', name: 'Kindle Paperwhite', icon: Smartphone, desc: 'Оптимизировано для E-Ink' },
    { id: 'ipad', name: 'iPad Pro', icon: Monitor, desc: 'Высокое разрешение, цветные иллюстрации' },
    { id: 'print', name: 'Печать (Pro Layout)', icon: Printer, desc: 'Типографский стандарт PDF/X-1a' },
    { id: 'web', name: 'Web / Разработка', icon: FileCode2, desc: 'Сырые данные и разметка' },
  ];

  const formats = {
    reading: [
      { id: 'epub', name: 'ePub', desc: 'Универсальный формат' },
      { id: 'fb2', name: 'FB2', desc: 'Популярно в СНГ' },
      { id: 'mobi', name: 'Mobi', desc: 'Старые Kindle' },
      { id: 'azw3', name: 'AZW3', desc: 'Современные Kindle' },
      { id: 'apple', name: 'Apple Books', desc: 'Оптимизация для iOS' },
    ],
    print: [
      { id: 'pdf', name: 'PDF/X-1a', desc: 'Типографский стандарт' },
      { id: 'docx', name: 'DOCX', desc: 'Microsoft Word' },
      { id: 'rtf', name: 'RTF', desc: 'Rich Text Format' },
    ],
    dev: [
      { id: 'md', name: 'Markdown', desc: 'Текстовая разметка' },
      { id: 'json', name: 'JSON', desc: 'Структура книги' },
      { id: 'html', name: 'HTML5', desc: 'Интерактивная книга' },
      { id: 'txt', name: 'TXT', desc: 'Простой текст' },
    ],
    archive: [
      { id: 'latex', name: 'LaTeX', desc: 'Идеальная верстка формул' },
      { id: 'xml', name: 'XML', desc: 'Архивный формат' },
    ]
  };

  const toggleFormat = (id: string) => {
    if (selectedFormats.includes(id)) {
      setSelectedFormats(selectedFormats.filter(f => f !== id));
    } else {
      setSelectedFormats([...selectedFormats, id]);
    }
  };

  const handleConvert = () => {
    if (selectedFormats.length === 0) return;
    setIsConverting(true);
    setProgress(0);
    setConverted(false);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsConverting(false);
          setConverted(true);
          setTimeout(() => setConverted(false), 5000);
          return 100;
        }
        return p + 5;
      });
    }, 100);
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <Layers size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Кузня Форматов (Omni-Convert)</h2>
            <p className="text-xs text-gray-400 italic">Интеллектуальная упаковка и экспорт</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
            <Upload size={18} />
            OCR Распознавание
          </button>
          <button 
            onClick={handleConvert}
            disabled={isConverting || selectedFormats.length === 0}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isConverting ? <Loader2 size={18} className="animate-spin" /> : <FileDown size={18} />}
            {isConverting ? 'Конвертация...' : 'Batch Export'}
          </button>
        </div>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto flex gap-8">
          
          {/* Left Column: Settings */}
          <div className="w-2/3 space-y-8">
            {/* Smart Presets */}
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Settings2 size={20} className="text-indigo-600" />
                Интеллектуальный пресет
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {devices.map(device => (
                  <button
                    key={device.id}
                    onClick={() => setSelectedDevice(device.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      selectedDevice === device.id 
                        ? 'bg-indigo-50 border-indigo-200 shadow-sm ring-1 ring-indigo-600' 
                        : 'bg-white border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-xl ${selectedDevice === device.id ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                        <device.icon size={20} />
                      </div>
                      <span className="font-bold text-gray-900">{device.name}</span>
                    </div>
                    <p className="text-xs text-gray-500">{device.desc}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Formats Selection */}
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FileText size={20} className="text-indigo-600" />
                Выбор форматов
              </h3>
              <div className="space-y-6">
                
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Для чтения</h4>
                  <div className="flex flex-wrap gap-3">
                    {formats.reading.map(f => (
                      <button key={f.id} onClick={() => toggleFormat(f.id)} className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedFormats.includes(f.id) ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}>
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Для печати</h4>
                  <div className="flex flex-wrap gap-3">
                    {formats.print.map(f => (
                      <button key={f.id} onClick={() => toggleFormat(f.id)} className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedFormats.includes(f.id) ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}>
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Для разработчиков</h4>
                    <div className="flex flex-wrap gap-3">
                      {formats.dev.map(f => (
                        <button key={f.id} onClick={() => toggleFormat(f.id)} className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedFormats.includes(f.id) ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}>
                          {f.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Для архивации</h4>
                    <div className="flex flex-wrap gap-3">
                      {formats.archive.map(f => (
                        <button key={f.id} onClick={() => toggleFormat(f.id)} className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedFormats.includes(f.id) ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}>
                          {f.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </section>
          </div>

          {/* Right Column: Preview & Status */}
          <div className="w-1/3">
            <div className="bg-white rounded-[32px] border border-[#5A5A40]/10 shadow-sm p-6 sticky top-0">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-indigo-600" />
                Генератор Preview
              </h3>
              
              <div className="aspect-[3/4] bg-gray-100 rounded-2xl border border-gray-200 mb-6 flex items-center justify-center relative overflow-hidden">
                {/* Simulated 3D Preview */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"></div>
                <div className="w-3/4 h-3/4 bg-white shadow-2xl rounded-r-lg border-l-4 border-indigo-600 flex flex-col p-4 transform rotate-y-12 perspective-1000 transition-transform duration-500 hover:rotate-y-0 cursor-pointer">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-2 bg-gray-100 rounded w-full mb-2"></div>
                  <div className="h-2 bg-gray-100 rounded w-full mb-2"></div>
                  <div className="h-2 bg-gray-100 rounded w-5/6 mb-2"></div>
                  <div className="mt-auto h-32 bg-gray-50 rounded border border-gray-100 flex items-center justify-center text-gray-400 text-xs">Иллюстрация</div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                  {devices.find(d => d.id === selectedDevice)?.name}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Выбрано форматов:</span>
                  <span className="font-bold">{selectedFormats.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ориентировочный размер:</span>
                  <span className="font-bold">~{(selectedFormats.length * 2.4).toFixed(1)} MB</span>
                </div>
              </div>

              <AnimatePresence>
                {isConverting && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6"
                  >
                    <div className="flex justify-between text-xs font-bold text-indigo-600 mb-2">
                      <span>Конвертация...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-indigo-50 rounded-full h-2 overflow-hidden">
                      <div className="bg-indigo-600 h-2 rounded-full transition-all duration-100" style={{ width: `${progress}%` }}></div>
                    </div>
                  </motion.div>
                )}
                {converted && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="mt-6 bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 border border-green-200"
                  >
                    <CheckCircle size={20} className="text-green-600 shrink-0" />
                    <div className="text-sm">
                      <p className="font-bold">Успешно экспортировано!</p>
                      <p className="text-green-600/80 text-xs">Архив сохранен в загрузки.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
