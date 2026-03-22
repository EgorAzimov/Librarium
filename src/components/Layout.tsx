import React from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  FileEdit, 
  Layers, 
  Zap, 
  Settings as SettingsIcon,
  LogOut,
  Book,
  Sparkles,
  Globe,
  ShieldCheck,
  Users,
  Map,
  Search
} from 'lucide-react';
import { auth } from '../firebase';
import { UserProfile } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
  activeModule: string;
  setActiveModule: (module: string) => void;
  profile: UserProfile | null;
  activeProject: string | null;
}

export default function Layout({ children, activeModule, setActiveModule, profile, activeProject }: LayoutProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Дашборд', icon: LayoutDashboard, color: 'indigo' },
    { id: 'editor', label: 'Ателье автора', icon: PenTool, requiresProject: true, color: 'amber' },
    { id: 'story-branches', label: 'Ветвление сюжета', icon: Layers, requiresProject: true, color: 'rose' },
    { id: 'story-graph', label: 'Граф сюжета', icon: Map, requiresProject: true, color: 'violet' },
    { id: 'muse', label: 'Нейро-Муза', icon: Sparkles, requiresProject: true, color: 'cyan' },
    { id: 'world-hub', label: 'Лаборатория мира', icon: Globe, requiresProject: true, color: 'emerald' },
    { id: 'edit-bay', label: 'Редакторский отсек', icon: FileEdit, requiresProject: true, color: 'blue' },
    { id: 'production', label: 'Производственный хаб', icon: Layers, requiresProject: true, color: 'orange' },
    { id: 'format-forge', label: 'Кузня Форматов', icon: Layers, requiresProject: true, color: 'pink' },
    { id: 'library3d', label: '3D-Библиотека', icon: Book, requiresProject: false, color: 'teal' },
    { id: 'knowledge-sphere', label: 'Сфера Знаний', icon: Sparkles, requiresProject: false, color: 'sky' },
    { id: 'libron', label: 'Браузер Libron', icon: Search, requiresProject: false, color: 'lime' },
    { id: 'rights-vault', label: 'RightsVault', icon: ShieldCheck, requiresProject: true, color: 'red' },
    { id: 'market-optimizer', label: 'Market Optimizer', icon: Zap, requiresProject: true, color: 'yellow' },
    { id: 'legal-vault', label: 'Юридический сейф', icon: ShieldCheck, requiresProject: true, color: 'slate' },
    { id: 'contracts', label: 'Шаблоны контрактов', icon: FileEdit, requiresProject: false, color: 'gray' },
    { id: 'piracy', label: 'Анти-Пиратство', icon: ShieldCheck, requiresProject: false, color: 'zinc' },
    { id: 'reader-portal', label: 'Мост читателя', icon: Users, requiresProject: true, color: 'purple' },
    { id: 'beta-tools', label: 'Бета-ридинг', icon: Users, requiresProject: true, color: 'fuchsia' },
    { id: 'interactive', label: 'QR-коды', icon: Zap, requiresProject: true, color: 'indigo' },
    { id: 'codex-forge', label: 'Кузница кодекса', icon: Zap, requiresProject: true, color: 'amber' },
    { id: 'settings', label: 'Настройки', icon: SettingsIcon, color: 'gray' },
    { id: 'documentation', label: 'Документация', icon: Book, color: 'blue' },
  ];

  const colorClasses: Record<string, string> = {
    indigo: 'text-indigo-600 bg-indigo-50/50 hover:bg-indigo-100 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] border-indigo-100',
    amber: 'text-amber-600 bg-amber-50/50 hover:bg-amber-100 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] border-amber-100',
    rose: 'text-rose-600 bg-rose-50/50 hover:bg-rose-100 hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] border-rose-100',
    violet: 'text-violet-600 bg-violet-50/50 hover:bg-violet-100 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] border-violet-100',
    cyan: 'text-cyan-600 bg-cyan-50/50 hover:bg-cyan-100 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] border-cyan-100',
    emerald: 'text-emerald-600 bg-emerald-50/50 hover:bg-emerald-100 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] border-emerald-100',
    blue: 'text-blue-600 bg-blue-50/50 hover:bg-blue-100 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] border-blue-100',
    orange: 'text-orange-600 bg-orange-50/50 hover:bg-orange-100 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] border-orange-100',
    pink: 'text-pink-600 bg-pink-50/50 hover:bg-pink-100 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] border-pink-100',
    teal: 'text-teal-600 bg-teal-50/50 hover:bg-teal-100 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] border-teal-100',
    sky: 'text-sky-600 bg-sky-50/50 hover:bg-sky-100 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] border-sky-100',
    lime: 'text-lime-600 bg-lime-50/50 hover:bg-lime-100 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] border-lime-100',
    red: 'text-red-600 bg-red-50/50 hover:bg-red-100 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] border-red-100',
    yellow: 'text-yellow-600 bg-yellow-50/50 hover:bg-yellow-100 hover:shadow-[0_0_20px_rgba(234,179,8,0.4)] border-yellow-100',
    slate: 'text-slate-600 bg-slate-50/50 hover:bg-slate-100 hover:shadow-[0_0_20px_rgba(100,116,139,0.4)] border-slate-100',
    gray: 'text-gray-600 bg-gray-50/50 hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(107,114,128,0.4)] border-gray-100',
    zinc: 'text-zinc-600 bg-zinc-50/50 hover:bg-zinc-100 hover:shadow-[0_0_20px_rgba(113,113,122,0.4)] border-zinc-100',
    purple: 'text-purple-600 bg-purple-50/50 hover:bg-purple-100 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] border-purple-100',
    fuchsia: 'text-fuchsia-600 bg-fuchsia-50/50 hover:bg-fuchsia-100 hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] border-fuchsia-100',
  };

  const activeColorClasses: Record<string, string> = {
    indigo: 'bg-indigo-600 text-white shadow-indigo-200',
    amber: 'bg-amber-600 text-white shadow-amber-200',
    rose: 'bg-rose-600 text-white shadow-rose-200',
    violet: 'bg-violet-600 text-white shadow-violet-200',
    cyan: 'bg-cyan-600 text-white shadow-cyan-200',
    emerald: 'bg-emerald-600 text-white shadow-emerald-200',
    blue: 'bg-blue-600 text-white shadow-blue-200',
    orange: 'bg-orange-600 text-white shadow-orange-200',
    pink: 'bg-pink-600 text-white shadow-pink-200',
    teal: 'bg-teal-600 text-white shadow-teal-200',
    sky: 'bg-sky-600 text-white shadow-sky-200',
    lime: 'bg-lime-600 text-white shadow-lime-200',
    red: 'bg-red-600 text-white shadow-red-200',
    yellow: 'bg-yellow-600 text-white shadow-yellow-200',
    slate: 'bg-slate-600 text-white shadow-slate-200',
    gray: 'bg-gray-600 text-white shadow-gray-200',
    zinc: 'bg-zinc-600 text-white shadow-zinc-200',
    purple: 'bg-purple-600 text-white shadow-purple-200',
    fuchsia: 'bg-fuchsia-600 text-white shadow-fuchsia-200',
  };

  return (
    <div className="flex h-screen bg-[#f5f5f0] font-sans text-[#1a1a1a]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#5A5A40]/10 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-bottom border-[#5A5A40]/5">
          <div className="bg-[#5A5A40] p-2 rounded-lg text-white">
            <Book size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Librarium</span>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const isDisabled = item.requiresProject && !activeProject;
            const colorClass = colorClasses[item.color] || 'text-gray-500 hover:bg-gray-50';
            const activeClass = activeColorClasses[item.color] || 'bg-[#5A5A40] text-white';

            return (
              <button
                key={item.id}
                disabled={isDisabled}
                onClick={() => setActiveModule(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium group",
                  activeModule === item.id 
                    ? activeClass + " shadow-lg" 
                    : colorClass,
                  isDisabled && "opacity-30 cursor-not-allowed grayscale"
                )}
              >
                <div className={cn(
                  "transition-transform duration-300 group-hover:scale-110",
                  activeModule === item.id ? "text-white" : ""
                )}>
                  <item.icon size={20} />
                </div>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#5A5A40]/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#5A5A40]/5 mb-4">
            <img 
              src={profile?.photoURL || 'https://picsum.photos/seed/user/100/100'} 
              className="w-10 h-10 rounded-full border border-[#5A5A40]/20" 
              alt="Avatar" 
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{profile?.displayName}</p>
              <p className="text-xs text-gray-500 capitalize">{profile?.role}</p>
            </div>
          </div>
          <button 
            onClick={() => auth.signOut()}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            Выйти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative w-full">
        {children}
      </main>
    </div>
  );
}
