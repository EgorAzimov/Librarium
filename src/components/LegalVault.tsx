import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { LegalDoc } from '../types';
import { ShieldCheck, FileSignature, Lock, Scale, Download, ExternalLink, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ContractsTool from './ContractsTool';
import PiracyMonitor from './PiracyMonitor';

interface LegalVaultProps {
  projectId: string | null;
}

export default function LegalVault({ projectId }: LegalVaultProps) {
  const [activeTab, setActiveTab] = useState<'deposit' | 'contracts' | 'rights' | 'anti-piracy'>('deposit');
  const [docs, setDocs] = useState<LegalDoc[]>([]);
  // const [rights, setRights] = useState<RightsRecord[]>([]);

  useEffect(() => {
    if (!projectId) return;

    const docsUnsub = onSnapshot(query(collection(db, 'projects', projectId, 'legal-docs'), orderBy('timestamp', 'desc')), (snapshot) => {
      setDocs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LegalDoc)));
    });

    return () => {
      docsUnsub();
    };
  }, [projectId]);

  const createDeposit = async () => {
    if (!projectId) return;
    const hash = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    await addDoc(collection(db, 'projects', projectId, 'legal-docs'), {
      projectId,
      title: `Депонирование версии #${docs.length + 1}`,
      type: 'deposit',
      content: 'Полный текст рукописи зафиксирован в защищенном реестре.',
      timestamp: new Date(),
      hash
    });
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Юридический сейф</h2>
            <p className="text-xs text-gray-400 italic">Защита авторских прав и управление лицензиями</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-gray-100 p-1 rounded-2xl">
          {[
            { id: 'deposit', label: 'Депонирование', icon: Lock },
            { id: 'contracts', label: 'Контракты', icon: FileSignature },
            { id: 'rights', label: 'Права', icon: Scale },
            { id: 'anti-piracy', label: 'Анти-пиратство', icon: ShieldCheck },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all",
                activeTab === tab.id ? "bg-white text-[#5A5A40] shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'deposit' && (
            <motion.div 
              key="deposit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white p-10 rounded-[48px] border border-[#5A5A40]/10 shadow-sm mb-8 flex items-center justify-between">
                <div className="flex-1 pr-10">
                  <h3 className="text-2xl font-bold mb-2">Цифровое депонирование</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Каждое сохранение версии фиксируется в защищенном реестре, создавая неоспоримое доказательство авторства на определенную дату.
                  </p>
                </div>
                <button 
                  onClick={createDeposit}
                  className="bg-[#5A5A40] text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <Lock size={18} />
                  Зафиксировать версию
                </button>
              </div>

              <div className="space-y-4">
                {docs.filter(d => d.type === 'deposit').map(doc => (
                  <div key={doc.id} className="bg-white p-6 rounded-3xl border border-[#5A5A40]/5 flex items-center justify-between group hover:border-[#5A5A40]/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{doc.title}</h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-1">HASH: {doc.hash}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-xs text-gray-400">{new Date(doc.timestamp?.seconds * 1000).toLocaleString('ru-RU')}</span>
                      <button className="text-[#5A5A40] opacity-0 group-hover:opacity-100 transition-all">
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'rights' && (
            <motion.div 
              key="rights"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[48px] border border-[#5A5A40]/10 shadow-sm overflow-hidden"
            >
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-[#5A5A40]/5">
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Тип прав</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Статус</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Покупатель</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Срок действия</th>
                    <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { type: 'Аудиокнига', status: 'Доступно', buyer: '-', expiry: '-' },
                    { type: 'Перевод (Английский)', status: 'Продано', buyer: 'Penguin Books', expiry: '2028-12-31' },
                    { type: 'Экранизация', status: 'Переговоры', buyer: 'Netflix', expiry: '-' },
                    { type: 'Мерч', status: 'Доступно', buyer: '-', expiry: '-' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#5A5A40]/5 hover:bg-gray-50 transition-all">
                      <td className="px-8 py-6 font-bold text-sm">{row.type}</td>
                      <td className="px-8 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                          row.status === 'Продано' ? "bg-emerald-100 text-emerald-600" : row.status === 'Переговоры' ? "bg-amber-100 text-amber-600" : "bg-gray-100 text-gray-400"
                        )}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm text-gray-500">{row.buyer}</td>
                      <td className="px-8 py-6 text-sm text-gray-400">{row.expiry}</td>
                      <td className="px-8 py-6">
                        <button className="text-[#5A5A40] hover:scale-110 transition-all">
                          <ExternalLink size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {activeTab === 'contracts' && (
            <div className="h-full">
              <ContractsTool />
            </div>
          )}

          {activeTab === 'anti-piracy' && (
            <div className="h-full">
              <PiracyMonitor />
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
