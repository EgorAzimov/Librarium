import React from 'react';
import { motion } from 'motion/react';
import { Map, Users, Package, Link2, Search, Filter } from 'lucide-react';

export default function StoryGraph() {

  // Mock data for the graph
  const nodes = [
    { id: 'n1', type: 'character', label: 'Герой', x: 200, y: 150, color: 'bg-blue-500' },
    { id: 'n2', type: 'character', label: 'Злодей', x: 600, y: 150, color: 'bg-red-500' },
    { id: 'n3', type: 'location', label: 'Старый замок', x: 400, y: 300, color: 'bg-emerald-500' },
    { id: 'n4', type: 'item', label: 'Амулет', x: 200, y: 450, color: 'bg-amber-500' },
    { id: 'n5', type: 'character', label: 'Наставник', x: 100, y: 300, color: 'bg-purple-500' },
  ];

  const edges = [
    { source: 'n1', target: 'n3', label: 'Отправляется в' },
    { source: 'n2', target: 'n3', label: 'Скрывается в' },
    { source: 'n1', target: 'n4', label: 'Ищет' },
    { source: 'n5', target: 'n1', label: 'Обучает' },
    { source: 'n2', target: 'n4', label: 'Владеет' },
  ];

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
            <Map size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Граф сюжета (X-Ray Engine)</h2>
            <p className="text-xs text-gray-400 italic">Семантические связи и отслеживание инвентаря</p>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Поиск узла..." 
              className="bg-gray-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-64"
            />
          </div>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
            <Filter size={18} />
            Фильтры
          </button>
        </div>
      </header>

      <div className="flex-1 relative overflow-hidden bg-gray-50">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #5A5A40 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

        {/* Graph Area */}
        <div className="absolute inset-0 overflow-auto p-10">
          <div className="relative w-[1200px] h-[800px] bg-white/50 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-inner">
            
            {/* Edges (SVG Lines) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {edges.map((edge, i) => {
                const sourceNode = nodes.find(n => n.id === edge.source);
                const targetNode = nodes.find(n => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const dx = targetNode.x - sourceNode.x;
                const dy = targetNode.y - sourceNode.y;
                
                // Calculate mid point for label
                const midX = sourceNode.x + dx / 2;
                const midY = sourceNode.y + dy / 2;

                return (
                  <g key={i}>
                    <line 
                      x1={sourceNode.x} 
                      y1={sourceNode.y} 
                      x2={targetNode.x} 
                      y2={targetNode.y} 
                      stroke="#cbd5e1" 
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <rect 
                      x={midX - 40} 
                      y={midY - 10} 
                      width="80" 
                      height="20" 
                      fill="white" 
                      rx="4" 
                      stroke="#e2e8f0"
                    />
                    <text 
                      x={midX} 
                      y={midY + 4} 
                      textAnchor="middle" 
                      fontSize="10" 
                      fill="#64748b" 
                      fontWeight="bold"
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node) => (
              <motion.div
                key={node.id}
                drag
                dragMomentum={false}
                className={`absolute w-24 h-24 -ml-12 -mt-12 rounded-2xl shadow-lg flex flex-col items-center justify-center cursor-grab active:cursor-grabbing border-2 border-white ${node.color}`}
                style={{ left: node.x, top: node.y }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {node.type === 'character' && <Users size={24} className="text-white mb-2" />}
                {node.type === 'location' && <Map size={24} className="text-white mb-2" />}
                {node.type === 'item' && <Package size={24} className="text-white mb-2" />}
                <span className="text-white text-xs font-bold text-center px-2 leading-tight">{node.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Legend / Sidebar */}
        <div className="absolute top-6 right-6 w-64 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 shadow-lg">
          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Легенда</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm font-medium">Персонажи</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
              <span className="text-sm font-medium">Локации</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-amber-500"></div>
              <span className="text-sm font-medium">Предметы (Инвентарь)</span>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Инструменты</h3>
            <button className="w-full bg-indigo-50 text-indigo-600 font-medium py-2 rounded-xl text-sm hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
              <Link2 size={16} />
              Создать связь
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
