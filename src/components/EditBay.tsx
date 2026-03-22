import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, onSnapshot, doc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { Comment, Chapter } from '../types';
import { 
  MessageSquare, 
  CheckCircle2, 
  User, 
  Clock,
  FileEdit,
  FileText,
  Layers,
  Layout,
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const getChapterIcon = (type: string) => {
  switch (type) {
    case 'part': return Layers;
    case 'chapter': return BookOpen;
    case 'scene': return Layout;
    default: return FileText;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'draft': return 'bg-orange-500';
    case 'review': return 'bg-blue-500';
    case 'final': return 'bg-emerald-500';
    default: return 'bg-gray-500';
  }
};

interface EditBayProps {
  projectId: string | null;
}

export default function EditBay({ projectId }: EditBayProps) {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [newComment, setNewComment] = useState('');
  const [commentType, setCommentType] = useState<Comment['type']>('plot');

  useEffect(() => {
    if (!projectId) return;

    const chaptersUnsubscribe = onSnapshot(collection(db, 'projects', projectId, 'chapters'), (snapshot) => {
      const chaps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Chapter));
      setChapters(chaps);
      if (!activeChapter && chaps.length > 0) {
        setActiveChapter(chaps.sort((a, b) => a.order - b.order)[0]);
      }
    });

    const commentsUnsubscribe = onSnapshot(collection(db, 'projects', projectId, 'comments'), (snapshot) => {
      const comms = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Comment));
      setComments(comms);
    });

    return () => {
      chaptersUnsubscribe();
      commentsUnsubscribe();
    };
  }, [projectId, activeChapter]);

  const handleAddComment = async () => {
    if (!projectId || !activeChapter || !newComment.trim() || !auth.currentUser) return;

    await addDoc(collection(db, 'projects', projectId, 'comments'), {
      projectId,
      chapterId: activeChapter.id,
      authorId: auth.currentUser.uid,
      text: newComment,
      type: commentType,
      resolved: false,
      createdAt: serverTimestamp()
    });
    setNewComment('');
  };

  const resolveComment = async (id: string) => {
    await updateDoc(doc(db, 'projects', projectId!, 'comments', id), { resolved: true });
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект для начала редактирования</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-16 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-[#5A5A40]/5 rounded-xl">
            <FileEdit size={20} className="text-[#5A5A40]" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">Редакторский отсек</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          СИНХРОНИЗАЦИЯ: ВКЛ
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r border-[#5A5A40]/10 bg-white/50 overflow-y-auto p-4 shrink-0">
          <div className="flex items-center justify-between mb-6 px-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-400">Структура кодекса</span>
            <span className="text-[10px] font-black text-[#5A5A40] bg-[#5A5A40]/10 px-2 py-0.5 rounded-full">{chapters.length}</span>
          </div>
          <div className="space-y-2">
            {chapters.sort((a, b) => a.order - b.order).map((ch) => {
              const isActive = activeChapter?.id === ch.id;
              const wordCount = ch.content?.trim().split(/\s+/).filter(Boolean).length || 0;
              const targetWords = 2000; // Mock target
              const progress = Math.min(100, (wordCount / targetWords) * 100);
              const Icon = getChapterIcon(ch.type);
              
              return (
                <motion.button
                  key={ch.id}
                  whileHover={{ x: 4, backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveChapter(ch)}
                  className={cn(
                    "w-full group relative flex flex-col gap-3 p-4 rounded-2xl transition-all duration-300 text-left border",
                    isActive 
                      ? "bg-white border-[#5A5A40]/30 shadow-md ring-1 ring-[#5A5A40]/10" 
                      : "bg-transparent border-transparent hover:border-[#5A5A40]/10"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded-xl transition-colors",
                        isActive ? "bg-[#5A5A40] text-white" : "bg-gray-100 text-gray-400 group-hover:text-gray-600 group-hover:bg-gray-200"
                      )}>
                        <Icon size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className={cn(
                          "text-sm font-bold transition-colors leading-tight",
                          isActive ? "text-[#5A5A40]" : "text-gray-600 group-hover:text-gray-900"
                        )}>
                          {ch.title}
                        </span>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400 mt-0.5">
                          {ch.type} {ch.order}
                        </span>
                      </div>
                    </div>
                    {isActive && <ChevronRight size={14} className="text-[#5A5A40] mt-1" />}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <FileText size={10} />
                        <span>{wordCount} / {targetWords} СЛ.</span>
                      </div>
                      <div className={cn(
                        "px-1.5 py-0.5 rounded-md",
                        ch.status === 'draft' ? "bg-orange-100 text-orange-600" :
                        ch.status === 'review' ? "bg-blue-100 text-blue-600" :
                        "bg-emerald-100 text-emerald-600"
                      )}>
                        {ch.status}
                      </div>
                    </div>
                    
                    <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className={cn("h-full rounded-full", getStatusColor(ch.status))}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </aside>

        <div className="flex-1 overflow-y-auto p-12 bg-white">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-serif font-bold mb-12">{activeChapter?.title}</h1>
            <div className="font-serif text-lg leading-relaxed text-gray-700 whitespace-pre-wrap">
              {activeChapter?.content || 'Текст отсутствует...'}
            </div>
          </div>
        </div>

        <aside className="w-96 border-l border-[#5A5A40]/10 bg-gray-50 overflow-y-auto shrink-0 flex flex-col">
          <div className="p-6 border-b border-[#5A5A40]/10 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <MessageSquare size={18} />
                Комментарии
              </h3>
            </div>
            
            <div className="space-y-3">
              <textarea 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Добавить комментарий..."
                className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#5A5A40] resize-none h-24"
              />
              <div className="flex gap-2">
                <select 
                  value={commentType}
                  onChange={(e) => setCommentType(e.target.value as Comment['type'])}
                  className="flex-1 bg-gray-50 border-none rounded-xl p-2 text-xs font-bold text-gray-500 focus:ring-2 focus:ring-[#5A5A40]"
                >
                  <option value="plot">Сюжет</option>
                  <option value="style">Стиль</option>
                  <option value="grammar">Грамматика</option>
                  <option value="other">Прочее</option>
                </select>
                <button 
                  onClick={handleAddComment}
                  className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#4a4a35] transition-all"
                >
                  Отправить
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 space-y-4">
            <AnimatePresence>
              {comments
                .filter(c => c.chapterId === activeChapter?.id)
                .sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis())
                .map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn(
                      "bg-white p-5 rounded-2xl shadow-sm border border-[#5A5A40]/5 relative group",
                      comment.resolved && "opacity-50 grayscale"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <User size={12} className="text-[#5A5A40]" />
                        <span className="text-xs font-bold text-gray-600">Редактор</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed mb-4">{comment.text}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[10px] text-gray-400">
                        <Clock size={10} />
                        <span>{comment.createdAt?.toDate().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      {!comment.resolved && (
                        <button 
                          onClick={() => resolveComment(comment.id)}
                          className="text-[#5A5A40] hover:text-emerald-600 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <CheckCircle2 size={18} />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
