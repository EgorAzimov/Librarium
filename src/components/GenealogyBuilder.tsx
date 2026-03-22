import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Network, Plus, Search, User, Link2, Trash2, Edit3 } from 'lucide-react';

interface Person {
  id: string;
  name: string;
  birth: string;
  death: string;
  role: string;
  parents: string[];
}

export default function GenealogyBuilder() {
  const [people, setPeople] = useState<Person[]>([
    { id: '1', name: 'Эйгон I Таргариен', birth: '27 до З.Э.', death: '37 от З.Э.', role: 'Король Андалов', parents: [] },
    { id: '2', name: 'Висенья Таргариен', birth: '29 до З.Э.', death: '44 от З.Э.', role: 'Королева', parents: [] },
    { id: '3', name: 'Мейгор I Таргариен', birth: '12 от З.Э.', death: '48 от З.Э.', role: 'Король', parents: ['1', '2'] },
  ]);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newPerson, setNewPerson] = useState<Partial<Person>>({ parents: [] });

  const handleAdd = () => {
    if (newPerson.name) {
      setPeople([...people, { ...newPerson, id: Date.now().toString() } as Person]);
      setNewPerson({ parents: [] });
      setShowAdd(false);
    }
  };

  const filteredPeople = people.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Network size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Генеалогический конструктор</h2>
            <p className="text-xs text-gray-400 italic">Построение семейных древ и династий</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors"
        >
          <Plus size={18} />
          Добавить персонажа
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по династии..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-[#5A5A40]/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-lg shadow-sm"
            />
          </div>

          {showAdd && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm grid grid-cols-2 gap-4"
            >
              <input 
                type="text" placeholder="Имя" 
                className="col-span-2 p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newPerson.name || ''} onChange={e => setNewPerson({...newPerson, name: e.target.value})}
              />
              <input 
                type="text" placeholder="Рождение (год/эпоха)" 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newPerson.birth || ''} onChange={e => setNewPerson({...newPerson, birth: e.target.value})}
              />
              <input 
                type="text" placeholder="Смерть (год/эпоха)" 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newPerson.death || ''} onChange={e => setNewPerson({...newPerson, death: e.target.value})}
              />
              <input 
                type="text" placeholder="Роль / Титул" 
                className="col-span-2 p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newPerson.role || ''} onChange={e => setNewPerson({...newPerson, role: e.target.value})}
              />
              <div className="col-span-2 flex justify-end gap-3 mt-4">
                <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-xl">Отмена</button>
                <button onClick={handleAdd} className="px-4 py-2 bg-[#5A5A40] text-white rounded-xl flex items-center gap-2">Сохранить</button>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPeople.map(person => (
              <motion.div 
                key={person.id}
                layout
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm relative group"
              >
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><Edit3 size={16}/></button>
                  <button 
                    onClick={() => setPeople(people.filter(p => p.id !== person.id))}
                    className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                  ><Trash2 size={16}/></button>
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-[#5A5A40]/10 p-3 rounded-full text-[#5A5A40]">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{person.name}</h3>
                    <p className="text-sm text-gray-500">{person.role}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400">Рождение:</span>
                    <span className="font-medium">{person.birth || 'Неизвестно'}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400">Смерть:</span>
                    <span className="font-medium">{person.death || 'Неизвестно'}</span>
                  </div>
                  {person.parents.length > 0 && (
                    <div className="pt-2">
                      <span className="text-gray-400 block mb-1 flex items-center gap-1"><Link2 size={14}/> Родители:</span>
                      <div className="flex flex-wrap gap-2">
                        {person.parents.map(parentId => {
                          const parent = people.find(p => p.id === parentId);
                          return parent ? (
                            <span key={parentId} className="bg-gray-100 px-2 py-1 rounded text-xs">{parent.name}</span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          {filteredPeople.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <Network size={48} className="mx-auto mb-4 opacity-20" />
              <p>Персонажи не найдены</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
