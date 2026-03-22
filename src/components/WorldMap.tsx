import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Map as MapIcon, Compass, MapPin, Search, X, Globe as GlobeIcon, BookOpen } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Location {
  id: string;
  name: string;
  position: [number, number, number];
  description: string;
  type: 'city' | 'dungeon' | 'landmark';
  resonance: number;
  year: number;
}

const locations: Location[] = [
  { id: '1', name: 'Этерния', position: [2, 1, 0.5], description: 'Столица древней империи, парящая над облаками.', type: 'city', resonance: 0.8, year: 1900 },
  { id: '2', name: 'Шепчущие леса', position: [-1, 2, -1], description: 'Лес, где деревья помнят каждое слово, сказанное под их кроной.', type: 'landmark', resonance: 0.6, year: 1950 },
  { id: '3', name: 'Разлом Бездны', position: [0, -2, 1.5], description: 'Место, где реальность истончается, пропуская тени иных миров.', type: 'dungeon', resonance: 0.9, year: 2010 },
  { id: '4', name: 'Гавань Ветров', position: [-2, -1, -0.5], description: 'Город вольных торговцев и искателей приключений.', type: 'city', resonance: 0.5, year: 1920 },
];

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          wireframe={true} 
          transparent 
          opacity={0.2} 
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.95, 64, 64]} />
        <meshStandardMaterial 
          color="#0a0a0a" 
          transparent 
          opacity={0.8} 
        />
      </mesh>
    </group>
  );
}

function LocationMarker({ location, onSelect, isSelected }: { location: Location, onSelect: (l: Location) => void, isSelected: boolean }) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <group position={location.position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh 
          onClick={() => onSelect(location)}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color={isSelected ? "#6366f1" : (hovered ? "#818cf8" : "#4f46e5")} 
            emissive={isSelected ? "#6366f1" : "#4f46e5"}
            emissiveIntensity={hovered || isSelected ? 2 : 0.5}
          />
        </mesh>
      </Float>
      
      {(hovered || isSelected) && (
        <Html distanceFactor={10}>
          <div className="bg-black/80 backdrop-blur-md border border-indigo-500/30 p-2 rounded-lg text-white whitespace-nowrap pointer-events-none">
            <p className="text-xs font-bold">{location.name}</p>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function WorldMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(2024);
  const [isLoreOpen, setIsLoreOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [dynamicLocations, setDynamicLocations] = useState<Location[]>(locations);
  const [worldInsights, setWorldInsights] = useState<string>('');

  const performLiveSearch = async (query: string) => {
    if (!query) return;
    setIsSearching(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Найди 5 реальных исторических или культурных локаций по запросу "${query}". 
        Верни результат в формате JSON массива объектов с полями: 
        id, name, position (массив [x, y, z] от -3 до 3), description, type ('city' | 'landmark'), resonance (0-1), year (год события).`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        }
      });

      const data = JSON.parse(response.text);
      setDynamicLocations(data);

      const insightResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Расскажи о текущих событиях или интересных фактах, связанных с "${query}". Ответь на русском языке.`,
        config: { tools: [{ googleSearch: {} }] }
      });
      setWorldInsights(insightResponse.text);

    } catch (error) {
      console.error("World search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const filteredLocations = useMemo(() => {
    return dynamicLocations.filter(loc => 
      (loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.description.toLowerCase().includes(searchQuery.toLowerCase())) &&
      loc.year <= currentTime
    );
  }, [searchQuery, currentTime, dynamicLocations]);

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full" />
      </div>

      <header className="h-20 border-b border-white/10 flex items-center justify-between px-10 shrink-0 z-10 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <MapIcon size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Интерактивный Лор (Lore Map)</h2>
            <p className="text-xs text-gray-400 italic">WebGL визуализация мира и событий (Real-time)</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
            <input 
              type="text"
              placeholder="Поиск по реальному миру..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && performLiveSearch(searchQuery)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-64 transition-all"
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-indigo-500"></div>
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsLoreOpen(!isLoreOpen)}
            className={`bg-white/5 border border-white/10 p-2 rounded-xl hover:bg-white/10 transition-colors ${isLoreOpen ? 'text-indigo-400 border-indigo-500/50' : ''}`}
          >
            <BookOpen size={20} />
          </button>
        </div>
      </header>

      {worldInsights && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 right-10 z-20 bg-black/60 backdrop-blur-lg border border-white/10 p-4 rounded-2xl max-w-sm text-sm text-white/80 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-2 text-indigo-400 font-bold">
            <GlobeIcon size={16} />
            <span>AI Сводка</span>
          </div>
          {worldInsights}
        </motion.div>
      )}

      <div className="flex-1 relative">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <Globe />
          
          {filteredLocations.map(loc => (
            <LocationMarker 
              key={loc.id} 
              location={loc} 
              onSelect={setSelectedLocation}
              isSelected={selectedLocation?.id === loc.id}
            />
          ))}
          
          <OrbitControls 
            enablePan={false} 
            minDistance={3} 
            maxDistance={10} 
            autoRotate={!selectedLocation}
            autoRotateSpeed={0.5}
          />
        </Canvas>

        {/* Time Slider */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 w-full max-w-xl px-8">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Хронология мира</span>
              <span className="text-xl font-mono font-bold text-emerald-400">{currentTime} год</span>
            </div>
            <input 
              type="range" 
              min="1900" 
              max="2026" 
              value={currentTime}
              onChange={(e) => setCurrentTime(parseInt(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between mt-2 text-[8px] font-bold text-white/20 uppercase tracking-widest">
              <span>Эпоха пара</span>
              <span>Великая война</span>
              <span>Наши дни</span>
            </div>
          </div>
        </div>

        {/* Lore Sidebar Toggle */}
        <div className="absolute top-10 right-10 z-10">
          <button 
            onClick={() => setIsLoreOpen(!isLoreOpen)}
            className="p-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all shadow-xl"
          >
            <BookOpen size={24} />
          </button>
        </div>

        {/* Lore Sidebar */}
        <AnimatePresence>
          {isLoreOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute top-0 right-0 bottom-0 w-96 z-20 bg-black/60 backdrop-blur-2xl border-l border-white/10 p-10 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-bold">Архивы Лора</h3>
                <button onClick={() => setIsLoreOpen(false)} className="text-white/40 hover:text-white"><X size={20} /></button>
              </div>

              <div className="space-y-8">
                {selectedLocation ? (
                  <div className="space-y-6">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                      <h4 className="text-emerald-400 font-bold mb-2">События в {selectedLocation.name}</h4>
                      <div className="space-y-4">
                        {[
                          { year: 1945, event: 'Основание города' },
                          { year: 1982, event: 'Великий пожар' },
                          { year: 2010, event: 'Технологический прорыв' },
                        ].filter(e => e.year <= currentTime).map((e, i) => (
                          <div key={i} className="flex gap-4 items-start">
                            <span className="text-[10px] font-mono text-white/40 mt-1">{e.year}</span>
                            <p className="text-sm text-gray-300">{e.event}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 text-white/20 italic">
                    <GlobeIcon size={48} className="mx-auto mb-4 opacity-10" />
                    <p>Выберите локацию на карте, чтобы увидеть связанные события</p>
                  </div>
                )}

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Глобальные сущности</h4>
                  {['Орден Стали', 'Коалиция Паровиков', 'Теневой Синдикат'].map(entity => (
                    <div key={entity} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/20 transition-all cursor-pointer">
                      <p className="text-sm font-bold">{entity}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay UI */}
        <AnimatePresence>
          {selectedLocation && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-10 right-10 w-80 bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl z-20"
            >
              <button 
                onClick={() => setSelectedLocation(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                ×
              </button>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-indigo-600/20 p-2 rounded-xl text-indigo-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selectedLocation.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">{selectedLocation.type}</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {selectedLocation.description}
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Резонанс сюжета</span>
                    <span className="text-indigo-400 font-bold">{Math.round(selectedLocation.resonance * 100)}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedLocation.resonance * 100}%` }}
                      className="h-full bg-indigo-500"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-indigo-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors">
                    Перейти к главе
                  </button>
                  <button 
                    onClick={() => setIsLoreOpen(true)}
                    className="bg-white/5 border border-white/10 text-white py-2 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors"
                  >
                    События (12)
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compass Overlay */}
        <div className="absolute bottom-10 left-10 flex items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl">
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center animate-spin-slow">
            <Compass size={24} className="text-indigo-400" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Координаты</p>
            <p className="text-sm font-mono text-indigo-400">42.8N / 15.3E</p>
          </div>
        </div>
      </div>
    </div>
  );
}
