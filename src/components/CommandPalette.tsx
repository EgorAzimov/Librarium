import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, Zap, FileText, Settings, Globe, Shield, Users, Sparkles, Eye, EyeOff, ZapOff } from 'lucide-react';
import { themes } from '../constants';

interface CommandItem {
  id: string;
  label: string;
  icon: any;
  action: () => void;
  category: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onCommand: (id: string) => void;
  isZenMode: boolean;
  toggleZenMode: () => void;
  activeThemeId: string;
  setActiveThemeId: (id: string) => void;
  isSmartSwitchEnabled: boolean;
  setIsSmartSwitchEnabled: (enabled: boolean) => void;
}

export default function CommandPalette({ 
  isOpen, 
  onClose, 
  onCommand, 
  isZenMode, 
  toggleZenMode,
  activeThemeId,
  setActiveThemeId,
  isSmartSwitchEnabled,
  setIsSmartSwitchEnabled
}: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'commands' | 'themes'>('commands');
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = [
    { id: 'new-chapter', label: 'Новая глава', icon: FileText, action: () => onCommand('new-chapter'), category: 'Редактор' },
    { id: 'zen-mode', label: isZenMode ? 'Выйти из Zen-режима' : 'Войти в Zen-режим', icon: isZenMode ? EyeOff : Eye, action: toggleZenMode, category: 'Вид' },
    { id: 'smart-switch', label: isSmartSwitchEnabled ? 'Выключить Smart Switch' : 'Включить Smart Switch', icon: isSmartSwitchEnabled ? ZapOff : Zap, action: () => setIsSmartSwitchEnabled(!isSmartSwitchEnabled), category: 'Атмосфера' },
    { id: 'muse-ai', label: 'Запустить Музу', icon: Sparkles, action: () => onCommand('muse-ai'), category: 'Инструменты' },
    { id: 'world-hub', label: 'Лаборатория мира', icon: Globe, action: () => onCommand('world-hub'), category: 'Инструменты' },
    { id: 'legal-vault', label: 'Юридический сейф', icon: Shield, action: () => onCommand('legal-vault'), category: 'Инструменты' },
    { id: 'reader-portal', label: 'Мост читателя', icon: Users, action: () => onCommand('reader-portal'), category: 'Инструменты' },
    { id: 'settings', label: 'Настройки', icon: Settings, action: () => onCommand('settings'), category: 'Система' },
    { id: 'export', label: 'Экспорт книги', icon: Zap, action: () => onCommand('export'), category: 'Выпуск' },
    { id: 'story-branches', label: 'Ветвление сюжета', icon: FileText, action: () => onCommand('story-branches'), category: 'Редактор' },
    { id: 'story-graph', label: 'Граф сюжета', icon: FileText, action: () => onCommand('story-graph'), category: 'Редактор' },
    { id: 'market-optimizer', label: 'Market Optimizer', icon: Zap, action: () => onCommand('market-optimizer'), category: 'Выпуск' },
    { id: 'library3d', label: '3D-Библиотека', icon: FileText, action: () => onCommand('library3d'), category: 'Выпуск' },
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  const filteredThemes = themes.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.genre?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setSearch('');
        setSelectedIndex(0);
        inputRef.current?.focus();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onCommand('open-palette');
      }
      
      if (!isOpen) return;

      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        e.preventDefault();
        setActiveTab(prev => prev === 'commands' ? 'themes' : 'commands');
        setSelectedIndex(0);
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const max = activeTab === 'commands' ? filteredCommands.length : filteredThemes.length;
        setSelectedIndex(prev => (prev + 1) % max);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const max = activeTab === 'commands' ? filteredCommands.length : filteredThemes.length;
        setSelectedIndex(prev => (prev - 1 + max) % max);
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (activeTab === 'commands' && filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          onClose();
        } else if (activeTab === 'themes' && filteredThemes[selectedIndex]) {
          setActiveThemeId(filteredThemes[selectedIndex].id);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, filteredThemes, selectedIndex, onClose, onCommand, activeTab, setActiveThemeId]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-2xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden relative"
          >
            <div className="flex border-b border-gray-100">
              <button 
                onClick={() => setActiveTab('commands')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'commands' ? 'text-[#5A5A40] border-b-2 border-[#5A5A40]' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Команды
              </button>
              <button 
                onClick={() => setActiveTab('themes')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'themes' ? 'text-[#5A5A40] border-b-2 border-[#5A5A40]' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Темы (Атмосфера)
              </button>
            </div>

            <div className="p-6 border-b border-gray-100 flex items-center gap-4">
              <Search className="text-gray-400" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={activeTab === 'commands' ? "Введите команду..." : "Поиск темы или жанра..."}
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg font-medium placeholder:text-gray-300"
              />
              <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg text-[10px] font-bold text-gray-400">
                <Command size={10} />
                <span>K</span>
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {activeTab === 'commands' ? (
                filteredCommands.length > 0 ? (
                  <div className="space-y-1">
                    {filteredCommands.map((cmd, index) => (
                      <button
                        key={cmd.id}
                        onClick={() => { cmd.action(); onClose(); }}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                          index === selectedIndex ? 'bg-[#5A5A40] text-white shadow-lg' : 'hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-xl ${index === selectedIndex ? 'bg-white/20' : 'bg-gray-100'}`}>
                            <cmd.icon size={18} />
                          </div>
                          <div className="text-left">
                            <p className="font-bold text-sm">{cmd.label}</p>
                            <p className={`text-[10px] uppercase tracking-widest ${index === selectedIndex ? 'text-white/60' : 'text-gray-400'}`}>
                              {cmd.category}
                            </p>
                          </div>
                        </div>
                        {index === selectedIndex && (
                          <span className="text-[10px] font-bold opacity-60">ENTER</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center italic text-gray-400">Команды не найдены</div>
                )
              ) : (
                filteredThemes.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2 p-2">
                    {filteredThemes.map((theme, index) => (
                      <button
                        key={theme.id}
                        onClick={() => { setActiveThemeId(theme.id); onClose(); }}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`flex items-center gap-4 p-4 rounded-2xl transition-all border ${
                          index === selectedIndex 
                            ? 'bg-[#5A5A40] text-white border-transparent shadow-lg' 
                            : activeThemeId === theme.id 
                              ? 'bg-gray-50 border-[#5A5A40] text-[#5A5A40]' 
                              : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div 
                          className="w-10 h-10 rounded-xl shrink-0" 
                          style={{ background: `linear-gradient(135deg, ${theme.color1}, ${theme.color2})` }}
                        />
                        <div className="text-left overflow-hidden">
                          <p className="font-bold text-sm truncate">{theme.name}</p>
                          <p className={`text-[10px] uppercase tracking-widest truncate ${index === selectedIndex ? 'text-white/60' : 'text-gray-400'}`}>
                            {theme.genre || 'Атмосфера'}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center italic text-gray-400">Темы не найдены</div>
                )
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
