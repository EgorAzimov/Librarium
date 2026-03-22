import React, { useState, useEffect, useRef } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { Project, ProjectStatus } from '../types';
import { Plus, BookOpen, Clock, Tag, ChevronRight, Search, Settings2, Globe, Activity, FileText, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { GoogleGenAI } from "@google/genai";

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Tilt Component ---
function TiltCard({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={cn("perspective-1000", className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div 
        className="h-full w-full"
        style={{ transform: 'translateZ(50px)' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// --- Liquid Button ---
// (Unused for now, but kept for future reference)
/*
function LiquidButton({ children, onClick, className }: { children: React.ReactNode, onClick?: () => void, className?: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <motion.button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden group transition-all duration-300",
        "shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)]",
        "hover:-translate-y-1 active:translate-y-0",
        className
      )}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: isHovered ? '0%' : '100%' }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="absolute inset-0 bg-white/10 pointer-events-none"
      />
      
      <motion.div
        animate={{ scale: isPressed ? 0.95 : 1 }}
        className="relative z-10 flex items-center justify-center gap-2"
      >
        {children}
      </motion.div>
    </motion.button>
  );
}
*/

// 3D Gear Component
function RedGear() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z -= 0.002;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, (state.mouse.y * Math.PI) / 10, 0.05);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, (state.mouse.x * Math.PI) / 10, 0.05);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.8}>
        <torusKnotGeometry args={[2, 0.5, 128, 32]} />
        <MeshDistortMaterial 
          color="#ff1a1a" 
          emissive="#4a0000" 
          distort={0.4} 
          speed={1.5} 
          roughness={0.2} 
          metalness={0.8} 
        />
      </mesh>
    </Float>
  );
}

interface DashboardProps {
  onSelectProject: (id: string) => void;
}

export default function Dashboard({ onSelectProject }: DashboardProps) {
  const [view, setView] = useState<'start' | 'library'>('start');
  const [projects, setProjects] = useState<Project[]>([]);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [sloganIndex, setSloganIndex] = useState(0);
  const [liveNews, setLiveNews] = useState<string>('');

  const slogans = [
    "Ваша история начинается здесь...", 
    "Синхронизация воображения...", 
    `Добро пожаловать, ${auth.currentUser?.displayName || 'Егор'}`
  ];

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Найди последние новости из мира литературы и книжного рынка на сегодня. Ответь на русском языке в 3-4 предложениях.",
          config: { tools: [{ googleSearch: {} }] }
        });
        setLiveNews(response.text);
      } catch (err) {
        console.error("News fetch error:", err);
      }
    };
    fetchNews();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSloganIndex(i => (i + 1) % 3); // slogans.length is 3
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'projects'), where('authorId', '==', auth.currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
      setProjects(projs);
    });
    return unsubscribe;
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim() || !auth.currentUser) return;

    try {
      await addDoc(collection(db, 'projects'), {
        title: newProjectTitle,
        description: '',
        authorId: auth.currentUser.uid,
        status: 'planning',
        metadata: { genres: [] },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewProjectTitle('');
      setShowNewProjectModal(false);
      setView('library');
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const getStatusColor = (status: ProjectStatus) => {
    const colors: Record<ProjectStatus, string> = {
      planning: 'bg-blue-100 text-blue-700',
      writing: 'bg-amber-100 text-amber-700',
      editing: 'bg-purple-100 text-purple-700',
      proofreading: 'bg-indigo-100 text-indigo-700',
      typesetting: 'bg-emerald-100 text-emerald-700',
      'cover-design': 'bg-pink-100 text-pink-700',
      published: 'bg-slate-100 text-slate-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusLabel = (status: ProjectStatus) => {
    const labels: Record<ProjectStatus, string> = {
      planning: 'Планирование',
      writing: 'Написание',
      editing: 'Редактирование',
      proofreading: 'Корректура',
      typesetting: 'Верстка',
      'cover-design': 'Дизайн обложки',
      published: 'Опубликовано'
    };
    return labels[status] || status;
  };

  if (view === 'library') {
    return (
      <div className="p-10 w-full h-full overflow-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <button 
              onClick={() => setView('start')}
              className="flex items-center gap-2 text-gray-500 hover:text-[#5A5A40] mb-4 transition-colors"
            >
              <ArrowLeft size={16} />
              На стартовый экран
            </button>
            <h1 className="text-4xl font-bold tracking-tight text-[#1a1a1a] mb-2">Ваша библиотека</h1>
            <p className="text-gray-500 italic">Управляйте своими литературными проектами</p>
          </div>
          <button 
            onClick={() => setShowNewProjectModal(true)}
            className="bg-[#5A5A40] text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-[#4a4a35] transition-all shadow-lg active:scale-95"
          >
            <Plus size={20} />
            Новый проект
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-[#5A5A40]/10 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
              onClick={() => onSelectProject(project.id)}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="bg-[#5A5A40]/5 p-3 rounded-2xl text-[#5A5A40]">
                  <BookOpen size={24} />
                </div>
                <span className={cn("text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full", getStatusColor(project.status))}>
                  {getStatusLabel(project.status)}
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#5A5A40] transition-colors">{project.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-6 h-10 italic">
                {project.description || 'Нет описания...'}
              </p>

              <div className="flex items-center gap-4 text-xs text-gray-400 border-t border-gray-50 pt-6">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{project.updatedAt?.toDate().toLocaleDateString('ru-RU') || 'Недавно'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Tag size={14} />
                  <span>{project.metadata.genres[0] || 'Без жанра'}</span>
                </div>
                <div className="ml-auto text-[#5A5A40] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}

          {projects.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-[#5A5A40]/20 rounded-[32px]">
              <p className="text-gray-400 italic">У вас пока нет активных проектов. Начните с создания первого!</p>
            </div>
          )}
        </div>

        {/* New Project Modal */}
        {showNewProjectModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-[32px] p-10 max-w-md w-full shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6">Создать новую книгу</h2>
              <form onSubmit={handleCreateProject}>
                <div className="mb-8">
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Название</label>
                  <input 
                    autoFocus
                    type="text" 
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    placeholder="Например: Тени забытых предков"
                    className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[#5A5A40] transition-all"
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setShowNewProjectModal(false)}
                    className="flex-1 py-4 text-gray-500 font-medium hover:bg-gray-50 rounded-2xl transition-all"
                  >
                    Отмена
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-[#5A5A40] text-white font-medium py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95"
                  >
                    Создать
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#050505] text-white overflow-hidden flex flex-col">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ff4444" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
          <RedGear />
          <fog attach="fog" args={['#050505', 5, 15]} />
        </Canvas>
      </div>

      {/* The Crown (Top Panel) */}
      <header className="relative z-10 h-20 px-8 flex items-center justify-between bg-black/20 backdrop-blur-md border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4 w-1/3">
          <div className="relative">
            <img src={auth.currentUser?.photoURL || `https://ui-avatars.com/api/?name=${auth.currentUser?.displayName || 'User'}&background=random`} alt="Profile" className="w-10 h-10 rounded-full border-2 border-white/20" />
            <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)] pointer-events-none"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold">{auth.currentUser?.displayName || 'Егор'}</span>
            <span className="text-xs text-white/50">Pro Writer</span>
          </div>
        </div>

        <div className="w-1/3 flex justify-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input 
              type="text" 
              placeholder="Умный поиск по черновикам, персонажам..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
            />
          </div>
        </div>

        <div className="w-1/3 flex justify-end">
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm transition-all">
            <Settings2 size={16} />
            Атмосфера
          </button>
        </div>
      </header>

      {/* The Canvas (Central Zone) */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">
        <div className="mb-16 h-12 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h2 
              key={sloganIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-light tracking-wide text-center"
            >
              {slogans[sloganIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Bento Menu */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full px-4">
          {/* Continue */}
          <TiltCard 
            className="col-span-2 md:col-span-2"
            onClick={() => projects.length > 0 && onSelectProject(projects[0].id)}
          >
            <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-8 text-left group hover:bg-white/10 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-red-500/30 transition-all"></div>
              <div className="flex items-center gap-3 mb-4 text-white/60">
                <Activity size={20} />
                <span className="text-sm uppercase tracking-widest font-bold">Продолжить</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{projects.length > 0 ? projects[0].title : 'Нет активных проектов'}</h3>
              <p className="text-white/50 text-sm mb-6">Последняя открытая глава</p>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-2">
                <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <div className="text-right text-xs text-white/40">Прогресс 78%</div>
            </div>
          </TiltCard>

          {/* New Project */}
          <TiltCard onClick={() => setShowNewProjectModal(true)}>
            <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-8 text-left group hover:bg-white/10 transition-all flex flex-col items-center justify-center text-center">
              <div className="bg-white/10 p-4 rounded-full mb-4 group-hover:bg-white/20 transition-all group-hover:scale-110">
                <Plus size={32} />
              </div>
              <span className="font-bold">Новый проект</span>
            </div>
          </TiltCard>

          {/* Library */}
          <TiltCard onClick={() => setView('library')}>
            <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-8 text-left group hover:bg-white/10 transition-all flex flex-col">
              <div className="flex items-center gap-3 mb-auto text-white/60">
                <BookOpen size={20} />
                <span className="text-sm uppercase tracking-widest font-bold">Библиотека</span>
              </div>
              <div className="mt-8">
                <div className="text-3xl font-bold mb-1">{projects.length}</div>
                <div className="text-sm text-white/50">Книг в работе</div>
              </div>
            </div>
          </TiltCard>

          {/* Live News */}
          <TiltCard className="col-span-2 md:col-span-4">
            <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] p-8 flex flex-col group hover:bg-white/10 transition-all">
              <div className="flex items-center gap-3 mb-4 text-white/60">
                <Globe size={20} className="text-blue-400" />
                <span className="text-sm uppercase tracking-widest font-bold">Литературные новости (Real-time)</span>
              </div>
              <div className="text-lg font-light leading-relaxed">
                {liveNews || "Загрузка актуальных новостей..."}
              </div>
            </div>
          </TiltCard>
        </div>
      </main>

      {/* The Pulse (Footer) */}
      <footer className="relative z-10 h-16 px-8 flex items-center justify-between bg-black/20 backdrop-blur-md border-t border-white/10 text-sm text-white/60 shrink-0">
        <div className="flex items-center gap-2">
          <FileText size={16} />
          <span>Сегодня написано <strong className="text-white">1,200</strong> слов</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Globe size={16} />
            <span>MSK: {new Date().toLocaleTimeString('ru-RU', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe size={16} />
            <span>NY: {new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false })}</span>
          </div>
        </div>
      </footer>

      {/* New Project Modal (Start Screen Version) */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a1a1a] border border-white/10 rounded-[32px] p-10 max-w-md w-full shadow-2xl text-white"
          >
            <h2 className="text-2xl font-bold mb-6">Создать новую книгу</h2>
            <form onSubmit={handleCreateProject}>
              <div className="mb-8">
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Название</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  placeholder="Например: Тени забытых предков"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
                />
              </div>
              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => setShowNewProjectModal(false)}
                  className="flex-1 py-4 text-white/50 font-medium hover:bg-white/5 rounded-2xl transition-all"
                >
                  Отмена
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-red-600 text-white font-medium py-4 rounded-2xl shadow-lg hover:bg-red-700 transition-all active:scale-95"
                >
                  Создать
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

