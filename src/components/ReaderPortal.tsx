import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { LivePost, PlotVote, Chapter } from '../types';
import { Users, MessageCircle, QrCode, Vote, Heart, DollarSign, Eye, Plus, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BetaTools from './BetaTools';
import InteractiveAddons from './InteractiveAddons';

interface ReaderPortalProps {
  projectId: string | null;
}

export default function ReaderPortal({ projectId }: ReaderPortalProps) {
  const [activeTab, setActiveTab] = useState<'live' | 'beta' | 'extras' | 'voting'>('live');
  const [livePosts, setLivePosts] = useState<LivePost[]>([]);
  // const [betaFeedback, setBetaFeedback] = useState<BetaFeedback[]>([]);
  const [votes, setVotes] = useState<PlotVote[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);

  useEffect(() => {
    if (!projectId) return;

    const liveUnsub = onSnapshot(query(collection(db, 'projects', projectId, 'live-posts'), orderBy('publishedAt', 'desc')), (snapshot) => {
      setLivePosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LivePost)));
    });
    const votesUnsub = onSnapshot(collection(db, 'projects', projectId, 'votes'), (snapshot) => {
      setVotes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PlotVote)));
    });
    const chaptersUnsub = onSnapshot(collection(db, 'projects', projectId, 'chapters'), (snapshot) => {
      setChapters(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Chapter)));
    });

    return () => {
      liveUnsub();
      votesUnsub();
      chaptersUnsub();
    };
  }, [projectId]);

  const publishChapter = async (chapterId: string) => {
    if (!projectId) return;
    await addDoc(collection(db, 'projects', projectId, 'live-posts'), {
      projectId,
      chapterId,
      publishedAt: new Date(),
      reactions: { heart: 0, fire: 0, star: 0 },
      donations: 0
    });
  };

  const createVote = async () => {
    if (!projectId) return;
    await addDoc(collection(db, 'projects', projectId, 'votes'), {
      projectId,
      question: 'Кого из героев оставить в живых в финале?',
      options: [
        { id: '1', text: 'Главный герой', votes: 0 },
        { id: '2', text: 'Его лучший друг', votes: 0 },
        { id: '3', text: 'Антагонист (искупление)', votes: 0 }
      ],
      active: true,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Мост читателя</h2>
            <p className="text-xs text-gray-400 italic">Портал взаимодействия с аудиторией</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-gray-100 p-1 rounded-2xl">
          {[
            { id: 'live', label: 'Живая книга', icon: MessageCircle },
            { id: 'beta', label: 'Бета-тестеры', icon: Users },
            { id: 'extras', label: 'Допы', icon: QrCode },
            { id: 'voting', label: 'Голосование', icon: Vote },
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
          {activeTab === 'live' && (
            <motion.div 
              key="live"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <div className="bg-white p-8 rounded-[48px] border border-[#5A5A40]/10 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-4">Опубликовать главу</h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                    Публикуйте книгу поглавно, получая мгновенную реакцию и донаты от читателей.
                  </p>
                </div>
                <div className="space-y-2">
                  {chapters.filter(c => !livePosts.some(p => p.chapterId === c.id)).map(c => (
                    <button 
                      key={c.id}
                      onClick={() => publishChapter(c.id)}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-[#5A5A40]/5 transition-all group"
                    >
                      <span className="text-xs font-bold truncate pr-4">{c.title}</span>
                      <Plus size={16} className="text-[#5A5A40] opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              {livePosts.map(post => {
                const chapter = chapters.find(c => c.id === post.chapterId);
                return (
                  <div key={post.id} className="bg-white p-8 rounded-[48px] border border-[#5A5A40]/10 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#5A5A40]/40">
                        {new Date(post.publishedAt?.seconds * 1000).toLocaleDateString('ru-RU')}
                      </span>
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                        <DollarSign size={14} />
                        {post.donations}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-4">{chapter?.title}</h3>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="flex items-center gap-1 text-red-500 bg-red-50 px-3 py-1 rounded-full text-xs font-bold">
                        <Heart size={14} fill="currentColor" />
                        {post.reactions?.heart || 0}
                      </div>
                      <div className="flex items-center gap-1 text-blue-500 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold">
                        <Eye size={14} />
                        {Math.floor(100 + (post.id.charCodeAt(0) % 900))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'voting' && (
            <motion.div 
              key="voting"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto space-y-8"
            >
              <button 
                onClick={createVote}
                className="w-full bg-white p-8 rounded-[48px] border-2 border-dashed border-[#5A5A40]/20 flex flex-col items-center justify-center text-[#5A5A40]/40 hover:border-[#5A5A40]/40 hover:text-[#5A5A40] transition-all"
              >
                <Vote size={32} className="mb-2" />
                <span className="font-bold">Создать новый опрос</span>
              </button>

              {votes.map(vote => (
                <div key={vote.id} className="bg-white p-10 rounded-[48px] border border-[#5A5A40]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold">{vote.question}</h3>
                    <span className="text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-600 px-3 py-1 rounded-full">Активно</span>
                  </div>
                  <div className="space-y-4">
                    {vote.options.map(opt => {
                      const totalVotes = vote.options.reduce((sum, o) => sum + o.votes, 0);
                      const percent = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                      return (
                        <div key={opt.id} className="relative h-16 bg-gray-50 rounded-2xl overflow-hidden group cursor-pointer">
                          <div 
                            className="absolute inset-y-0 left-0 bg-[#5A5A40]/10 transition-all duration-1000" 
                            style={{ width: `${percent}%` }} 
                          />
                          <div className="absolute inset-0 px-6 flex items-center justify-between font-bold text-sm">
                            <span>{opt.text}</span>
                            <span className="text-[#5A5A40]">{percent}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-8 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <div className="flex items-center gap-2">
                      <BarChart3 size={14} />
                      {vote.options.reduce((sum, o) => sum + o.votes, 0)} голосов
                    </div>
                    <div>Истекает: {new Date(vote.expiresAt?.seconds * 1000).toLocaleDateString('ru-RU')}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'beta' && (
            <div className="h-full">
              <BetaTools />
            </div>
          )}

          {activeTab === 'extras' && (
            <div className="h-full">
              <InteractiveAddons />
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
