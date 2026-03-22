import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, doc } from 'firebase/firestore';
import { Task, Project } from '../types';
import { 
  Calendar, 
  Plus,
  MoreVertical,
  Kanban,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductionHubProps {
  projectId: string | null;
}

export default function ProductionHub({ projectId }: ProductionHubProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!projectId) return;

    onSnapshot(collection(db, 'projects', projectId, 'tasks'), (snapshot) => {
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task)));
    });

    onSnapshot(doc(db, 'projects', projectId), (doc) => {
      setProject({ id: doc.id, ...doc.data() } as Project);
    });
  }, [projectId]);

  if (!projectId) return <div className="p-20 text-center italic text-gray-400">Выберите проект для управления производством</div>;

  const columns: { id: Task['status'], label: string }[] = [
    { id: 'todo', label: 'К выполнению' },
    { id: 'in-progress', label: 'В работе' },
    { id: 'review', label: 'Проверка' },
    { id: 'done', label: 'Готово' }
  ];

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Kanban size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Производственный хаб</h2>
            <p className="text-xs text-gray-400 italic">Координация этапов выпуска: {project?.title}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-all">
            <BarChart3 size={18} />
            Гант
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-[#5A5A40] text-white rounded-xl text-sm font-bold hover:bg-[#4a4a35] transition-all shadow-md">
            <Plus size={18} />
            Новая задача
          </button>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-x-auto">
        <div className="flex gap-8 h-full min-w-max">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6 px-2">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", 
                    col.id === 'todo' ? "bg-gray-300" : 
                    col.id === 'in-progress' ? "bg-amber-400" : 
                    col.id === 'review' ? "bg-indigo-400" : "bg-emerald-400"
                  )} />
                  {col.label}
                </h3>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {tasks.filter(t => t.status === col.id).map(task => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    className="bg-white p-6 rounded-[24px] border border-[#5A5A40]/5 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={cn(
                        "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                        task.priority === 'critical' ? "bg-red-100 text-red-600" :
                        task.priority === 'high' ? "bg-orange-100 text-orange-600" :
                        "bg-blue-100 text-blue-600"
                      )}>
                        {task.priority}
                      </span>
                      <button className="text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                    
                    <h4 className="text-sm font-bold mb-6 leading-tight">{task.title}</h4>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2 text-[10px] text-gray-400">
                        <Calendar size={12} />
                        <span>{task.dueDate?.toDate().toLocaleDateString('ru-RU') || 'Без даты'}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
