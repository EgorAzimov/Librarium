import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { GitBranch, Trash2, User, Link as LinkIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FamilyMember {
  id: string;
  name: string;
  role: string;
  birthDate?: string;
  deathDate?: string;
  notes?: string;
  x: number;
  y: number;
}

interface FamilyLink {
  id: string;
  sourceId: string;
  targetId: string;
  type: 'parent' | 'spouse' | 'sibling';
}

export default function GenealogyTool({ projectId }: { projectId: string | null }) {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [links, setLinks] = useState<FamilyLink[]>([]);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [isLinking, setIsLinking] = useState<string | null>(null); // ID of source member
  const [linkType, setLinkType] = useState<'parent' | 'spouse' | 'sibling'>('parent');
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!projectId) return;

    const membersUnsub = onSnapshot(collection(db, 'projects', projectId, 'familyMembers'), (snapshot) => {
      setMembers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FamilyMember)));
    });

    const linksUnsub = onSnapshot(collection(db, 'projects', projectId, 'familyLinks'), (snapshot) => {
      setLinks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FamilyLink)));
    });

    return () => {
      membersUnsub();
      linksUnsub();
    };
  }, [projectId]);

  const addMember = async (e: React.MouseEvent) => {
    if (!projectId || !svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    await addDoc(collection(db, 'projects', projectId, 'familyMembers'), {
      name: 'Новый персонаж',
      role: 'Роль',
      x,
      y
    });
  };

  const handleMemberClick = async (member: FamilyMember, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLinking) {
      if (isLinking !== member.id && projectId) {
        await addDoc(collection(db, 'projects', projectId, 'familyLinks'), {
          sourceId: isLinking,
          targetId: member.id,
          type: linkType
        });
      }
      setIsLinking(null);
    } else {
      setSelectedMember(member);
    }
  };

  const updateMember = async (id: string, data: Partial<FamilyMember>) => {
    if (!projectId) return;
    await updateDoc(doc(db, 'projects', projectId, 'familyMembers', id), data);
  };

  const deleteMember = async (id: string) => {
    if (!projectId) return;
    await deleteDoc(doc(db, 'projects', projectId, 'familyMembers', id));
    // Also delete associated links
    links.filter(l => l.sourceId === id || l.targetId === id).forEach(async (link) => {
      await deleteDoc(doc(db, 'projects', projectId, 'familyLinks', link.id));
    });
    setSelectedMember(null);
  };

  const deleteLink = async (id: string) => {
    if (!projectId) return;
    await deleteDoc(doc(db, 'projects', projectId, 'familyLinks', id));
  };

  const handleDrag = (id: string, e: React.MouseEvent) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    updateMember(id, { x, y });
  };

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект</div>;

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <GitBranch size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Генеалогический конструктор</h2>
            <p className="text-xs text-gray-400 italic">Построение семейных древ и связей</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {isLinking && (
            <div className="flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-xl text-sm font-medium">
              <span>Выберите цель для связи ({linkType})</span>
              <button onClick={() => setIsLinking(null)} className="hover:text-amber-900"><X size={16} /></button>
            </div>
          )}
          <div className="flex bg-gray-100 p-1 rounded-xl">
            {(['parent', 'spouse', 'sibling'] as const).map(type => (
              <button
                key={type}
                onClick={() => setLinkType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${linkType === type ? 'bg-white shadow-sm text-[#5A5A40]' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {type === 'parent' ? 'Родитель' : type === 'spouse' ? 'Супруг(а)' : 'Брат/Сестра'}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Canvas */}
        <div className="flex-1 relative bg-gray-50/50" onDoubleClick={addMember}>
          <svg ref={svgRef} className="w-full h-full absolute inset-0 pointer-events-none">
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#9CA3AF" />
              </marker>
            </defs>
            {links.map(link => {
              const source = members.find(m => m.id === link.sourceId);
              const target = members.find(m => m.id === link.targetId);
              if (!source || !target) return null;
              
              const strokeColor = link.type === 'parent' ? '#9CA3AF' : link.type === 'spouse' ? '#F472B6' : '#60A5FA';
              const strokeDasharray = link.type === 'spouse' ? '5,5' : 'none';

              return (
                <g key={link.id} className="pointer-events-auto cursor-pointer group" onClick={() => deleteLink(link.id)}>
                  <line
                    x1={source.x} y1={source.y}
                    x2={target.x} y2={target.y}
                    stroke={strokeColor}
                    strokeWidth="2"
                    strokeDasharray={strokeDasharray}
                    markerEnd={link.type === 'parent' ? "url(#arrowhead)" : ""}
                    className="transition-all group-hover:stroke-red-400 group-hover:stroke-[3px]"
                  />
                  {/* Invisible wider line for easier clicking */}
                  <line x1={source.x} y1={source.y} x2={target.x} y2={target.y} stroke="transparent" strokeWidth="15" />
                </g>
              );
            })}
          </svg>

          {members.map(member => (
            <motion.div
              key={member.id}
              drag
              dragMomentum={false}
              onDragEnd={(e) => handleDrag(member.id, e as any)}
              onClick={(e) => handleMemberClick(member, e)}
              style={{ x: member.x - 60, y: member.y - 40 }}
              className={`absolute w-[120px] bg-white p-3 rounded-2xl border-2 shadow-sm cursor-grab active:cursor-grabbing transition-colors ${selectedMember?.id === member.id ? 'border-[#5A5A40]' : isLinking === member.id ? 'border-amber-400' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-2 text-gray-400">
                  <User size={20} />
                </div>
                <h4 className="font-bold text-sm truncate w-full">{member.name}</h4>
                <p className="text-[10px] text-gray-500 truncate w-full">{member.role}</p>
              </div>
              
              {selectedMember?.id === member.id && !isLinking && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-2 bg-white p-1.5 rounded-xl shadow-md border border-gray-100">
                  <button onClick={(e) => { e.stopPropagation(); setIsLinking(member.id); }} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg" title="Создать связь">
                    <LinkIcon size={14} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); deleteMember(member.id); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Удалить">
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
          
          {members.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 italic pointer-events-none">
              Дважды кликните по холсту, чтобы добавить персонажа
            </div>
          )}
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col gap-4 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg">Свойства</h3>
                <button onClick={() => setSelectedMember(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Имя</label>
                  <input 
                    type="text" 
                    value={selectedMember.name} 
                    onChange={(e) => {
                      const newName = e.target.value;
                      setSelectedMember({...selectedMember, name: newName});
                      updateMember(selectedMember.id, { name: newName });
                    }}
                    className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Роль / Титул</label>
                  <input 
                    type="text" 
                    value={selectedMember.role} 
                    onChange={(e) => {
                      const newRole = e.target.value;
                      setSelectedMember({...selectedMember, role: newRole});
                      updateMember(selectedMember.id, { role: newRole });
                    }}
                    className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Рождение</label>
                    <input 
                      type="text" 
                      placeholder="Год/Дата"
                      value={selectedMember.birthDate || ''} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedMember({...selectedMember, birthDate: val});
                        updateMember(selectedMember.id, { birthDate: val });
                      }}
                      className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Смерть</label>
                    <input 
                      type="text" 
                      placeholder="Год/Дата"
                      value={selectedMember.deathDate || ''} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedMember({...selectedMember, deathDate: val});
                        updateMember(selectedMember.id, { deathDate: val });
                      }}
                      className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Заметки</label>
                  <textarea 
                    value={selectedMember.notes || ''} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedMember({...selectedMember, notes: val});
                      updateMember(selectedMember.id, { notes: val });
                    }}
                    className="w-full p-2 bg-gray-50 rounded-xl border border-gray-200 h-32 resize-none text-sm"
                    placeholder="Дополнительная информация..."
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
