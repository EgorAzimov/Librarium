import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Compass, 
  BookOpen, 
  Minimize2, 
  Quote, 
  Layers, 
  Sparkles, 
  Zap, 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  DollarSign,
  Users as UsersIcon,
  Flame,
  Settings,
  Info,
  Download
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Sphere, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { GoogleGenAI } from "@google/genai";

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Types ---
interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  description: string;
  tags: string[];
  resonance: number; // 0-100
  year: number;
  cover: string;
  styleAnalysis?: {
    metaphors: number;
    pacing: string;
    complexity: string;
  };
}

// --- Mock Data ---
const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Красная шестерня',
    author: 'Вы (Текущий проект)',
    genre: 'Dieselpunk',
    description: 'История о мире, где пар и сталь правят всем.',
    tags: ['Мрачно', 'Атмосферно', 'Технологии'],
    resonance: 95,
    year: 2024,
    cover: 'https://picsum.photos/seed/gear/400/600',
    styleAnalysis: { metaphors: 45, pacing: 'Быстрый', complexity: 'Средняя' }
  },
  {
    id: '2',
    title: 'Механическое сердце',
    author: 'Алекс Ривз',
    genre: 'Dieselpunk',
    description: 'Роман об искусственном интеллекте в эпоху индустриализации.',
    tags: ['Экзистенциализм', 'Механизмы', 'Драма'],
    resonance: 88,
    year: 1998,
    cover: 'https://picsum.photos/seed/heart/400/600',
    styleAnalysis: { metaphors: 75, pacing: 'Размеренный', complexity: 'Высокая' }
  },
  {
    id: '3',
    title: 'Стальные небеса',
    author: 'Мария Ветрова',
    genre: 'Utopia',
    description: 'Мир без войн, построенный на обломках старой империи.',
    tags: ['Светло', 'Будущее', 'Надежда'],
    resonance: 72,
    year: 2012,
    cover: 'https://picsum.photos/seed/sky/400/600',
    styleAnalysis: { metaphors: 30, pacing: 'Средний', complexity: 'Низкая' }
  },
  {
    id: '4',
    title: 'Код Империи',
    author: 'Виктор Гюго (AI)',
    genre: 'Biography',
    description: 'Жизнеописание великого архитектора цифровых миров.',
    tags: ['История', 'Личность', 'Глубоко'],
    resonance: 65,
    year: 2025,
    cover: 'https://picsum.photos/seed/code/400/600',
    styleAnalysis: { metaphors: 60, pacing: 'Медленный', complexity: 'Высокая' }
  }
];

// --- Sub-components ---

function GenreCompass({ onGenreSelect }: { onGenreSelect: (genre: string) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const genres = ['Dieselpunk', 'Utopia', 'Biography', 'Sci-Fi', 'Fantasy', 'Noir'];

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {genres.map((genre, i) => {
        const angle = (i / genres.length) * Math.PI * 2;
        const radius = 4;
        return (
          <Float key={genre} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Text
              position={[Math.cos(angle) * radius, Math.sin(angle) * 0.5, Math.sin(angle) * radius]}
              fontSize={0.5}
              color="#5A5A40"
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
              onClick={() => onGenreSelect(genre)}
            >
              {genre}
            </Text>
          </Float>
        );
      })}
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial color="#5A5A40" speed={3} distort={0.4} radius={1} />
      </Sphere>
    </group>
  );
}

function VisualRadar({ books, onSelect }: { books: Book[], onSelect: (book: Book) => void }) {
  return (
    <div className="relative w-full h-[500px] bg-white/50 rounded-3xl overflow-hidden border border-[#5A5A40]/10 backdrop-blur-sm">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Radar Circles */}
        {[1, 2, 3].map((i) => (
          <div 
            key={i}
            className="absolute border border-[#5A5A40]/10 rounded-full animate-pulse"
            style={{ width: `${i * 30}%`, height: `${i * 30}%` }}
          />
        ))}
        
        {/* Central Point (Current Request) */}
        <div className="z-10 bg-[#5A5A40] text-white p-4 rounded-full shadow-xl">
          <Search size={24} />
        </div>

        {/* Constellation Points */}
        {books.map((book, i) => {
          const angle = (i / books.length) * Math.PI * 2;
          const distance = 100 + (100 - book.resonance) * 2;
          return (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="absolute cursor-pointer group"
              style={{
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`
              }}
              onClick={() => onSelect(book)}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg group-hover:scale-125 transition-transform">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white px-2 py-1 rounded text-xs font-bold shadow-sm">
                  {book.title}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function KnowledgeSphere() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewMode, setViewMode] = useState<'radar' | 'compass' | 'reader' | 'compare' | 'resonance'>('radar');
  const [isImmersive, setIsImmersive] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
  const [aiInsights, setAiInsights] = useState<string>('');

  const performLiveSearch = async (query: string) => {
    if (!query) return;
    setIsSearching(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Найди 5 реальных популярных книг по запросу "${query}". 
        Верни результат в формате JSON массива объектов с полями: 
        id, title, author, genre, description, tags (массив строк), resonance (число 0-100), year (число).`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        }
      });

      const data = JSON.parse(response.text);
      const formattedBooks = data.map((b: any) => ({
        ...b,
        cover: `https://picsum.photos/seed/${b.title}/400/600`,
        styleAnalysis: { metaphors: Math.floor(Math.random() * 100), pacing: 'Динамичный', complexity: 'Средняя' }
      }));
      setBooks(formattedBooks);

      // Get AI insights about the trend
      const insightResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Проанализируй текущий тренд в литературе по запросу "${query}". Что сейчас популярно? Какие темы актуальны? Ответь на русском языке.`,
        config: { tools: [{ googleSearch: {} }] }
      });
      setAiInsights(insightResponse.text);

    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const filteredBooks = useMemo(() => {
    return books;
  }, [books]);

  return (
    <div className="p-8 w-full space-y-8 min-h-screen">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row gap-6 items-end justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-[#1a1a1a]">Сфера Знаний</h1>
          <p className="text-gray-500">Глобальный агрегатор литературных данных в реальном времени.</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setViewMode('radar')}
            className={`p-3 rounded-xl transition-all ${viewMode === 'radar' ? 'bg-[#5A5A40] text-white shadow-lg' : 'bg-white text-gray-500'}`}
          >
            <Zap size={20} />
          </button>
          <button 
            onClick={() => setViewMode('compass')}
            className={`p-3 rounded-xl transition-all ${viewMode === 'compass' ? 'bg-[#5A5A40] text-white shadow-lg' : 'bg-white text-gray-500'}`}
          >
            <Compass size={20} />
          </button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#5A5A40] transition-colors">
          <Search size={20} />
        </div>
        <input 
          type="text"
          placeholder="Поиск по мировым библиотекам в реальном времени..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-[#5A5A40]/10 rounded-2xl shadow-sm focus:ring-2 focus:ring-[#5A5A40]/20 focus:border-[#5A5A40] outline-none transition-all text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && performLiveSearch(searchQuery)}
        />
        {isSearching && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5A5A40]"></div>
          </div>
        )}
      </div>

      {aiInsights && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl border border-[#5A5A40]/10 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-3 text-[#5A5A40]">
            <Sparkles size={20} />
            <h3 className="font-bold text-lg">AI Анализ Трендов</h3>
          </div>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
            {aiInsights}
          </div>
        </motion.div>
      )}

      {/* Main Visualization Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {viewMode === 'radar' && (
            <VisualRadar books={filteredBooks} onSelect={setSelectedBook} />
          )}
          {viewMode === 'compass' && (
            <div className="h-[500px] bg-white rounded-3xl overflow-hidden border border-[#5A5A40]/10">
              <Canvas camera={{ position: [0, 0, 10] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <GenreCompass onGenreSelect={(g) => setSearchQuery(g)} />
                <OrbitControls enableZoom={false} />
              </Canvas>
            </div>
          )}
        </div>

        {/* Side Panel: Book Details / AI Layer */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {selectedBook ? (
              <motion.div
                key={selectedBook.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm space-y-6"
              >
                <div className="flex gap-4">
                  <img src={selectedBook.cover} className="w-24 h-36 rounded-lg object-cover shadow-md" alt="" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{selectedBook.title}</h3>
                    <p className="text-sm text-gray-500">{selectedBook.author}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedBook.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-[#5A5A40]/5 text-[#5A5A40] text-[10px] font-bold uppercase tracking-wider rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-[#f5f5f0] rounded-2xl">
                    <div className="flex items-center gap-2 mb-2 text-[#5A5A40]">
                      <Sparkles size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">AI Анализ Стиля</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Автор использует на <span className="font-bold text-[#5A5A40]">{selectedBook.styleAnalysis?.metaphors}%</span> больше метафор, чем в вашем текущем проекте.
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="bg-white p-2 rounded-lg text-center">
                        <p className="text-[10px] text-gray-400 uppercase">Темп</p>
                        <p className="text-xs font-bold">{selectedBook.styleAnalysis?.pacing}</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg text-center">
                        <p className="text-[10px] text-gray-400 uppercase">Сложность</p>
                        <p className="text-xs font-bold">{selectedBook.styleAnalysis?.complexity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setIsImmersive(true)}
                      className="flex-1 bg-[#5A5A40] text-white py-3 rounded-xl font-bold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <BookOpen size={18} />
                      Читать
                    </button>
                    <button 
                      onClick={() => setViewMode('compare')}
                      className="p-3 bg-white border border-[#5A5A40]/20 text-[#5A5A40] rounded-xl hover:bg-[#5A5A40]/5 transition-all"
                    >
                      <Layers size={18} />
                    </button>
                    <button 
                      onClick={() => setViewMode('resonance')}
                      className="p-3 bg-white border border-[#5A5A40]/20 text-[#5A5A40] rounded-xl hover:bg-[#5A5A40]/5 transition-all"
                    >
                      <BarChart3 size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-[#5A5A40]/10 rounded-3xl text-gray-400">
                <Info size={48} className="mb-4 opacity-20" />
                <p>Выберите книгу на радаре для анализа</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Immersive Reader Overlay */}
      <AnimatePresence>
        {isImmersive && selectedBook && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 bg-[#f5f5f0] flex flex-col"
          >
            <div className="p-6 border-b border-[#5A5A40]/10 flex items-center justify-between">
              <button 
                onClick={() => setIsImmersive(false)}
                className="flex items-center gap-2 text-gray-500 hover:text-[#5A5A40] transition-colors"
              >
                <ArrowLeft size={20} />
                <span>Назад в Сферу</span>
              </button>
              <div className="text-center">
                <h2 className="font-bold">{selectedBook.title}</h2>
                <p className="text-xs text-gray-500">{selectedBook.author}</p>
              </div>
              <div className="flex gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg"><Settings size={20} /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg"><Download size={20} /></button>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-12 max-w-3xl mx-auto">
              <div className="prose prose-stone lg:prose-xl">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left">
                  {selectedBook.description} Далеко-далеко за словесными горами в стране гласных и согласных живут рыбные тексты. Вдали от всех живут они в буквенных домах на берегу Семантика большого языкового океана. Маленький ручеек Даль журчит по всей стране и обеспечивает ее всеми необходимыми правилами. Эта парадигматическая страна, в которой жареные члены предложения залетают прямо в рот.
                </p>
                <p>
                  Даже всемогущая пунктуация не имеет власти над рыбными текстами, ведущими безорфографичный образ жизни. Однажды одна маленькая строчка рыбного текста по имени Lorem ipsum решила выйти в большой мир грамматики. Великий Оксмокс предупреждал ее о злых запятых, диких знаках вопроса и коварных точках с запятой, но текст не дал сбить себя с толку.
                </p>
                <blockquote className="border-l-4 border-[#5A5A40] pl-6 italic my-8 relative group">
                  "Истинная свобода начинается там, где заканчиваются границы привычного восприятия."
                  <button className="absolute -right-12 top-0 opacity-0 group-hover:opacity-100 p-2 bg-[#5A5A40] text-white rounded-lg transition-all">
                    <Quote size={16} />
                  </button>
                </blockquote>
                <p>
                  Он собрал свои семь заглавных букв, подпоясал инициал ремнем и пустился в дорогу. Взобравшись на первую вершину курсивных гор, он бросил последний взгляд на силуэт своего родного города Буквоград, на заголовок деревни Алфавит и на подзаголовок своего переулка Строчка. Грустный реторический вопрос скатился по его щеке и он продолжил свой путь.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resonance & Crowdfunding Overlay */}
      <AnimatePresence>
        {viewMode === 'resonance' && selectedBook && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-50 bg-[#f5f5f0] flex flex-col"
          >
            <div className="p-6 border-b border-[#5A5A40]/10 flex items-center justify-between bg-white">
              <button 
                onClick={() => setViewMode('radar')}
                className="flex items-center gap-2 text-gray-500 hover:text-[#5A5A40] transition-colors"
              >
                <ArrowLeft size={20} />
                <span>Назад к радару</span>
              </button>
              <h2 className="font-bold text-lg">Reader Resonance API: {selectedBook.title}</h2>
              <div className="w-20" />
            </div>

            <div className="flex-1 overflow-auto p-10">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Heatmap Section */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white p-8 rounded-[48px] border border-[#5A5A40]/10 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Flame className="text-orange-500" size={24} />
                      Тепловая карта чтения
                    </h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Глава 1: Экспозиция', value: 95, color: 'bg-orange-500' },
                        { label: 'Глава 2: Первый конфликт', value: 82, color: 'bg-orange-400' },
                        { label: 'Глава 3: Кульминация', value: 98, color: 'bg-red-500' },
                        { label: 'Глава 4: Развязка', value: 65, color: 'bg-orange-300' },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                            <span>{item.label}</span>
                            <span>{item.value}% удержания</span>
                          </div>
                          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${item.value}%` }}
                              className={`h-full ${item.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 p-6 bg-orange-50 rounded-3xl border border-orange-100 italic text-sm text-orange-800">
                      "Читатели чаще всего перечитывают сцену в таверне. Рекомендуется усилить эмоциональный фон в следующей главе."
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[48px] border border-[#5A5A40]/10 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <TrendingUp className="text-indigo-500" size={24} />
                      Динамика резонанса
                    </h3>
                    <div className="h-48 flex items-end gap-2">
                      {[40, 60, 45, 80, 95, 70, 85, 90, 100, 80, 60, 75].map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          className="flex-1 bg-indigo-100 rounded-t-lg hover:bg-indigo-500 transition-colors cursor-help group relative"
                        >
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10">
                            День {i+1}: {h}%
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Crowdfunding Section */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[48px] text-white shadow-xl shadow-indigo-600/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <DollarSign size={24} />
                      Микро-краудфандинг
                    </h3>
                    <div className="mb-8">
                      <p className="text-4xl font-bold mb-1">$1,240</p>
                      <p className="text-xs text-indigo-200 uppercase tracking-widest">Собрано на издание</p>
                    </div>
                    <div className="space-y-4">
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-3/4" />
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                        <span>75% от цели</span>
                        <span>$1,600 цель</span>
                      </div>
                    </div>
                    <button className="mt-8 w-full bg-white text-indigo-600 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2">
                      Поддержать автора
                    </button>
                  </div>

                  <div className="bg-white p-8 rounded-[48px] border border-[#5A5A40]/10 shadow-sm">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                      <UsersIcon size={20} className="text-gray-400" />
                      Топ меценатов
                    </h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Елена М.', amount: '$250', rank: 'Золотой' },
                        { name: 'Иван П.', amount: '$120', rank: 'Серебряный' },
                        { name: 'Анна С.', amount: '$80', rank: 'Бронзовый' },
                      ].map((m, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                              {m.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-bold">{m.name}</p>
                              <p className="text-[10px] text-gray-400 uppercase tracking-widest">{m.rank}</p>
                            </div>
                          </div>
                          <span className="font-bold text-indigo-600">{m.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Mode Overlay */}
      <AnimatePresence>
        {viewMode === 'compare' && selectedBook && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex"
          >
            {/* Left: External Book */}
            <div className="flex-1 border-r border-gray-200 flex flex-col">
              <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
                <span className="font-bold text-sm uppercase tracking-widest text-gray-400">Внешний источник: {selectedBook.title}</span>
                <button onClick={() => setViewMode('radar')}><Minimize2 size={18} /></button>
              </div>
              <div className="flex-1 p-8 overflow-auto">
                <div className="p-4 bg-white border rounded-xl cursor-move hover:shadow-md transition-all group relative">
                  <p className="text-sm italic">"Механизмы не чувствуют боли, но они помнят усталость металла."</p>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100">
                    <Layers size={14} className="text-[#5A5A40]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Current Project */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 bg-[#f5f5f0] border-b flex justify-between items-center">
                <span className="font-bold text-sm uppercase tracking-widest text-[#5A5A40]">Ваш проект: Красная шестерня</span>
              </div>
              <div className="flex-1 p-8 bg-[#f5f5f0] overflow-auto">
                <div className="min-h-full bg-white p-12 rounded-2xl shadow-sm border border-[#5A5A40]/10">
                  <h2 className="text-2xl font-bold mb-6">Глава 1: Пробуждение стали</h2>
                  <p className="text-gray-600 leading-relaxed">
                    Пар валил из всех щелей. Город дышал тяжело, натужно...
                  </p>
                  <div className="mt-8 p-4 border-2 border-dashed border-[#5A5A40]/20 rounded-xl text-center text-gray-400">
                    Перетащите цитату сюда для вставки
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
