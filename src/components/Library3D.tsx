import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Environment, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Eye, Star, Clock, X } from 'lucide-react';
import * as THREE from 'three';

interface BookProps {
  position: [number, number, number];
  color: string;
  title: string;
  author: string;
  onClick: () => void;
  rotation?: [number, number, number];
}

function BookMesh({ position, color, title, author, onClick, rotation = [0, 0, 0] }: BookProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        hovered ? position[1] + 0.5 : position[1],
        0.1
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        hovered ? -0.1 : rotation[2],
        0.1
      );
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
        castShadow
        receiveShadow
      >
        {/* Book Cover */}
        <boxGeometry args={[2, 3, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
        
        {/* Pages (White part) */}
        <mesh position={[0.05, 0, 0]}>
          <boxGeometry args={[1.9, 2.9, 0.35]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.8} />
        </mesh>

        {/* Spine Text */}
        <Text
          position={[-1.01, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.8}
        >
          {title}
        </Text>

        {/* Author Text */}
        <Text
          position={[0, -1.2, 0.21]}
          fontSize={0.15}
          color="rgba(255,255,255,0.8)"
          anchorX="center"
          anchorY="middle"
        >
          {author}
        </Text>
      </mesh>
    </group>
  );
}

export default function Library3D() {
  const [selectedBook, setSelectedBook] = useState<any | null>(null);

  const books = [
    { id: 1, title: 'Тени забытых предков', author: 'Егор', color: '#8b0000', reads: 12500, rating: 4.8, time: '12h 30m' },
    { id: 2, title: 'Кибер-Рассвет', author: 'Егор', color: '#00008b', reads: 8400, rating: 4.5, time: '8h 15m' },
    { id: 3, title: 'Эхо Пустоты', author: 'Егор', color: '#006400', reads: 21000, rating: 4.9, time: '15h 45m' },
    { id: 4, title: 'Последний Завет', author: 'Егор', color: '#4b0082', reads: 3200, rating: 4.2, time: '6h 20m' },
    { id: 5, title: 'Хроники Пепла', author: 'Егор', color: '#2f4f4f', reads: 15600, rating: 4.7, time: '10h 10m' },
  ];

  return (
    <div className="h-full w-full relative bg-[#0a0a0a] overflow-hidden">
      {/* 3D Canvas */}
      <Canvas shadows camera={{ position: [0, 2, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Environment preset="city" />

        <group position={[0, -1, 0]}>
          {/* Shelf */}
          <mesh position={[0, -1.6, 0]} receiveShadow>
            <boxGeometry args={[15, 0.2, 3]} />
            <meshStandardMaterial color="#3e2723" roughness={0.8} />
          </mesh>

          {/* Books */}
            {books.map((book, index) => (
              <BookMesh
                key={book.id}
                position={[(index - 2) * 2.2, 0, 0]}
                rotation={[0, 0, ((index % 10) / 10 - 0.5) * 0.1]}
                color={book.color}
                title={book.title}
                author={book.author}
                onClick={() => setSelectedBook(book)}
              />
            ))}
        </group>

        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2} 
          minAzimuthAngle={-Math.PI / 4} 
          maxAzimuthAngle={Math.PI / 4} 
        />
      </Canvas>

      {/* Overlay UI */}
      <div className="absolute top-8 left-8 pointer-events-none">
        <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">3D-Витрина</h1>
        <p className="text-white/60 italic mt-2">Интерактивная полка ваших произведений</p>
      </div>

      <div className="absolute bottom-8 left-8 pointer-events-none text-white/40 text-sm">
        Используйте мышь для вращения камеры. Кликните на книгу для просмотра статистики.
      </div>

      {/* Book Details Modal */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute top-0 right-0 h-full w-96 bg-black/80 backdrop-blur-xl border-l border-white/10 p-8 text-white shadow-2xl z-50 flex flex-col"
          >
            <button 
              onClick={() => setSelectedBook(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mt-12 mb-8">
              <div 
                className="w-32 h-48 rounded-lg shadow-2xl mx-auto mb-6 transform -rotate-6 border border-white/20"
                style={{ backgroundColor: selectedBook.color }}
              >
                <div className="w-full h-full flex items-center justify-center p-4 text-center">
                  <span className="font-serif font-bold text-white/80 text-sm">{selectedBook.title}</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">{selectedBook.title}</h2>
              <p className="text-center text-white/50 italic">Автор: {selectedBook.author}</p>
            </div>

            <div className="space-y-6 flex-1">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                <div className="bg-blue-500/20 p-3 rounded-xl text-blue-400">
                  <Eye size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Прочтений</p>
                  <p className="text-2xl font-bold">{selectedBook.reads.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                <div className="bg-amber-500/20 p-3 rounded-xl text-amber-400">
                  <Star size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Рейтинг</p>
                  <p className="text-2xl font-bold">{selectedBook.rating} / 5.0</p>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                <div className="bg-emerald-500/20 p-3 rounded-xl text-emerald-400">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold">Время чтения</p>
                  <p className="text-2xl font-bold">{selectedBook.time}</p>
                </div>
              </div>
            </div>

            <button className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-200 transition-colors mt-auto flex items-center justify-center gap-2">
              <BookOpen size={20} />
              Открыть в редакторе
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
