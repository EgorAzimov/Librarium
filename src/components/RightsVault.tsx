import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, FileCheck, Database, Cpu, AlertCircle, CheckCircle, Download, Share2, Key, Globe } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Version {
  id: string;
  hash: string;
  timestamp: string;
  status: 'confirmed' | 'pending';
  size: string;
}

export default function RightsVault() {
  const [isVaultLocked, setIsVaultLocked] = useState(true);
  const [legalNews, setLegalNews] = useState<string>('');
  const [versions] = useState<Version[]>([
    { id: 'v1', hash: '0x7f8e...a1b2', timestamp: '2026-03-20 14:30', status: 'confirmed', size: '1.2 MB' },
    { id: 'v2', hash: '0x3c4d...e5f6', timestamp: '2026-03-21 09:15', status: 'confirmed', size: '1.4 MB' },
    { id: 'v3', hash: '0x9a0b...c1d2', timestamp: '2026-03-22 11:00', status: 'pending', size: '1.5 MB' },
  ]);

  useEffect(() => {
    const fetchLegalNews = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Найди последние новости об авторском праве и защите интеллектуальной собственности в мире литературы на сегодня. Ответь на русском языке в 2-3 предложениях.",
          config: { tools: [{ googleSearch: {} }] }
        });
        setLegalNews(response.text);
      } catch (err) {
        console.error("Legal news fetch error:", err);
      }
    };
    fetchLegalNews();
  }, []);

  const unlockVault = () => {
    // Simulate E2EE decryption
    setIsVaultLocked(false);
  };

  return (
    <div className="h-full flex flex-col bg-[#0a0a0a] text-white overflow-hidden">
      <header className="h-20 border-b border-white/10 flex items-center justify-between px-10 shrink-0 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-600 p-2.5 rounded-2xl text-white shadow-lg shadow-emerald-600/20">
            <Shield size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Blockchain RightsVault</h2>
            <p className="text-xs text-gray-400 italic">Децентрализованное депонирование и E2EE защита (Real-time)</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Mainnet Connected</span>
          </div>
        </div>
      </header>

      <div className="flex-1 p-10 overflow-y-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Security Status */}
          <div className="lg:col-span-1 space-y-6">
            {legalNews && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6"
              >
                <div className="flex items-center gap-2 mb-3 text-emerald-400 font-bold text-xs uppercase tracking-widest">
                  <Globe size={14} />
                  <span>Правовой мониторинг</span>
                </div>
                <p className="text-sm text-emerald-100/80 leading-relaxed italic">
                  {legalNews}
                </p>
              </motion.div>
            )}
            
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Lock size={80} />
              </div>
              
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Lock className="text-emerald-500" size={20} />
                Статус защиты
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">E2EE Шифрование</span>
                  <span className="text-xs font-bold text-emerald-400">АКТИВНО</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Ключ доступа</span>
                  <span className="text-xs font-bold text-gray-200">Локальное хранилище</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Смарт-контракт</span>
                  <span className="text-xs font-bold text-indigo-400">v2.4.1 (Verified)</span>
                </div>
              </div>

              <button 
                onClick={unlockVault}
                className={`mt-8 w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  isVaultLocked 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20' 
                    : 'bg-white/10 text-emerald-400 cursor-default'
                }`}
              >
                {isVaultLocked ? (
                  <>
                    <Key size={18} />
                    Разблокировать Vault
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    Доступ разрешен
                  </>
                )}
              </button>
            </div>

            <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10 rounded-3xl p-8">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Cpu size={20} className="text-indigo-400" />
                Смарт-контракт
              </h3>
              <p className="text-sm text-gray-400 mb-6">
                Автоматическое распределение роялти и подтверждение авторства через децентрализованную сеть.
              </p>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl text-xs font-bold transition-all">
                Настроить условия
              </button>
            </div>
          </div>

          {/* Right: Version History */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Database size={20} className="text-emerald-500" />
                  История депонирования
                </h3>
                <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-2">
                  <Plus size={16} />
                  Задепонировать версию
                </button>
              </div>

              <div className="space-y-4">
                {versions.map((v, idx) => (
                  <motion.div 
                    key={v.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/5 border border-white/5 rounded-2xl p-5 flex items-center justify-between group hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${v.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                        <FileCheck size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-sm">Версия {v.id.toUpperCase()}</span>
                          <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                            v.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {v.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 font-mono">
                          <span>{v.hash}</span>
                          <span>•</span>
                          <span>{v.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                        <Download size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-6 flex items-start gap-4">
              <div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
                <AlertCircle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-amber-500 text-sm mb-1">Внимание</h4>
                <p className="text-xs text-amber-500/70 leading-relaxed">
                  Ваш приватный ключ хранится только на этом устройстве. Потеря ключа приведет к невозможности восстановления доступа к зашифрованным версиям в Vault.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Plus({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
