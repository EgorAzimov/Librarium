import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { Project } from '../types';
import { 
  Zap, 
  Download, 
  Globe, 
  FileText, 
  Smartphone,
  ExternalLink,
  Book
} from 'lucide-react';
import { motion } from 'motion/react';

interface CodexForgeProps {
  projectId: string | null;
}

export default function CodexForge({ projectId }: CodexForgeProps) {
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!projectId) return;
    onSnapshot(doc(db, 'projects', projectId), (doc) => {
      setProject({ id: doc.id, ...doc.data() } as Project);
    });
  }, [projectId]);

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект для выпуска</div>;

  const exportFormats = [
    { id: 'epub', label: 'ePub', icon: Smartphone, desc: 'Для электронных книг' },
    { id: 'pdf', label: 'PDF (Print)', icon: FileText, desc: 'Для типографии' },
    { id: 'mobi', label: 'Mobi/KF8', icon: Book, desc: 'Для Amazon Kindle' },
  ];

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Zap size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Кузница кодекса</h2>
            <p className="text-xs text-gray-400 italic">Выпуск и дистрибуция: {project?.title}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-10 max-w-5xl mx-auto w-full space-y-12">
        <section>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">Экспорт и верстка</h3>
          <div className="grid grid-cols-3 gap-6">
            {exportFormats.map(format => (
              <motion.div 
                key={format.id}
                whileHover={{ y: -4 }}
                className="bg-white p-8 rounded-[32px] border border-[#5A5A40]/10 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-[#5A5A40]/5 p-3 rounded-2xl text-[#5A5A40] group-hover:bg-[#5A5A40] group-hover:text-white transition-all">
                    <format.icon size={24} />
                  </div>
                  <Download size={18} className="text-gray-300 group-hover:text-[#5A5A40] transition-colors" />
                </div>
                <h4 className="text-lg font-bold mb-1">{format.label}</h4>
                <p className="text-xs text-gray-400 italic">{format.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">Платформы публикации</h3>
          <div className="bg-white rounded-[40px] border border-[#5A5A40]/10 overflow-hidden shadow-sm">
            {[
              { name: 'Amazon KDP', status: 'Не подключено', color: 'text-amber-500' },
              { name: 'IngramSpark', status: 'Не подключено', color: 'text-blue-500' },
              { name: 'ЛитРес / Ridero', status: 'Готово к выгрузке', color: 'text-emerald-500' }
            ].map((platform, i) => (
              <div key={platform.name} className={cn(
                "p-8 flex items-center justify-between hover:bg-gray-50 transition-colors",
                i !== 2 && "border-b border-gray-50"
              )}>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                    <Globe size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-bold">{platform.name}</h4>
                    <p className={cn("text-xs font-bold uppercase tracking-widest", platform.color)}>{platform.status}</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-[#5A5A40] hover:underline">
                  Настроить
                  <ExternalLink size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
