import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { WikiEntry, Moodboard } from '../types';
import { Globe, BookOpen, Languages, Palette, GitBranch, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ConlangTool from './ConlangTool';
import GenealogyTool from './GenealogyTool';

interface WorldHubProps {
  projectId: string | null;
}

export default function WorldHub({ projectId }: WorldHubProps) {
  const [activeTab, setActiveTab] = useState<'wiki' | 'conlang' | 'moodboard' | 'family-tree'>('wiki');
  const [wiki, setWiki] = useState<WikiEntry[]>([]);
  // const [conlangs, setConlangs] = useState<ConLang[]>([]);
  const [moodboards, setMoodboards] = useState<Moodboard[]>([]);
  // const [familyTrees, setFamilyTrees] = useState<FamilyTree[]>([]);

  useEffect(() => {
    if (!projectId) return;

    const wikiUnsub = onSnapshot(query(collection(db, 'projects', projectId, 'wiki'), orderBy('title')), (snapshot) => {
      setWiki(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WikiEntry)));
    });
    const moodboardUnsub = onSnapshot(collection(db, 'projects', projectId, 'moodboards'), (snapshot) => {
      setMoodboards(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Moodboard)));
    });

    return () => {
      wikiUnsub();
      moodboardUnsub();
    };
  }, [projectId]);

  const addWikiEntry = async () => {
    if (!projectId) return;
    await addDoc(collection(db, 'projects', projectId, 'wiki'), {
      projectId,
      title: 'Новый термин',
      content: 'Описание термина...',
      category: 'term',
      createdAt: new Date()
    });
  };

  const addMoodboard = async () => {
    if (!projectId) return;
    await addDoc(collection(db, 'projects', projectId, 'moodboards'), {
      projectId,
      title: 'Новый мудборд',
      assets: [
        { type: 'image', url: 'https://picsum.photos/seed/world/800/600', label: 'Атмосфера' },
        { type: 'color', url: '#5A5A40', label: 'Основной цвет' }
      ]
    });
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Globe size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Лаборатория мира</h2>
            <p className="text-xs text-gray-400 italic">Трансмедийный хаб построения вселенной</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-gray-100 p-1 rounded-2xl">
          {[
            { id: 'wiki', label: 'Википедия', icon: BookOpen },
            { id: 'conlang', label: 'Языки', icon: Languages },
            { id: 'moodboard', label: 'Мудборды', icon: Palette },
            { id: 'family-tree', label: 'Древо', icon: GitBranch },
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
          {activeTab === 'wiki' && (
            <motion.div 
              key="wiki"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <button 
                onClick={addWikiEntry}
                className="h-48 border-2 border-dashed border-[#5A5A40]/20 rounded-[40px] flex flex-col items-center justify-center text-[#5A5A40]/40 hover:border-[#5A5A40]/40 hover:text-[#5A5A40] transition-all"
              >
                <Plus size={32} className="mb-2" />
                <span className="font-bold text-sm">Добавить запись</span>
              </button>
              {wiki.map(entry => (
                <div key={entry.id} className="bg-white p-8 rounded-[40px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#5A5A40]/40">{entry.category}</span>
                    <button onClick={() => deleteDoc(doc(db, 'projects', projectId, 'wiki', entry.id))} className="text-red-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{entry.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">{entry.content}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'moodboard' && (
            <motion.div 
              key="moodboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <button 
                onClick={addMoodboard}
                className="h-64 border-2 border-dashed border-[#5A5A40]/20 rounded-[40px] flex flex-col items-center justify-center text-[#5A5A40]/40 hover:border-[#5A5A40]/40 hover:text-[#5A5A40] transition-all"
              >
                <Plus size={32} className="mb-2" />
                <span className="font-bold text-sm">Создать мудборд</span>
              </button>
              {moodboards.map(board => (
                <div key={board.id} className="bg-white p-8 rounded-[40px] border border-[#5A5A40]/10 shadow-sm overflow-hidden">
                  <h3 className="text-xl font-bold mb-6">{board.title}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {board.assets.map((asset, i) => (
                      <div key={i} className="relative group rounded-2xl overflow-hidden aspect-video bg-gray-100">
                        {asset.type === 'image' && <img src={asset.url} className="w-full h-full object-cover" alt={asset.label} />}
                        {asset.type === 'color' && <div style={{ backgroundColor: asset.url }} className="w-full h-full" />}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                          <span className="text-white text-[10px] font-bold uppercase tracking-widest">{asset.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'conlang' && (
            <div className="h-full">
              <ConlangTool />
            </div>
          )}

          {activeTab === 'family-tree' && (
            <div className="h-full">
              <GenealogyTool projectId={projectId} />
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
