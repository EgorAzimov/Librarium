import React, { useState } from 'react';
import { UserProfile } from '../types';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Key, 
  Database, 
  Users,
  Bell,
  Cloud,
  ChevronRight,
  Save,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

interface SettingsProps {
  profile: UserProfile | null;
}

export default function Settings({ profile }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const sections = [
    { id: 'profile', label: 'Профиль', icon: Users, desc: 'Ваши личные данные и роль в системе' },
    { id: 'security', label: 'Безопасность', icon: Shield, desc: '2FA, пароли и аудит-лог' },
    { id: 'api', label: 'Интеграции API', icon: Key, desc: 'Ключи для ISBN, магазинов и проверки текста' },
    { id: 'backup', label: 'Резервное копирование', icon: Cloud, desc: 'Настройка облачных и локальных бэкапов' },
    { id: 'notifications', label: 'Уведомления', icon: Bell, desc: 'Настройка оповещений о правках и дедлайнах' },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold mb-6">Настройки профиля</h3>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Отображаемое имя</label>
                <input type="text" defaultValue={profile?.displayName || ''} className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" defaultValue={profile?.email || ''} disabled className="w-full p-3 bg-gray-100 text-gray-500 rounded-xl border border-gray-200 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Биография</label>
                <textarea rows={4} placeholder="Расскажите о себе..." className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none resize-none"></textarea>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={handleSave} className="bg-[#5A5A40] text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
                {saved ? <CheckCircle size={18} /> : <Save size={18} />}
                {saved ? 'Сохранено' : 'Сохранить изменения'}
              </button>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold mb-6">Безопасность</h3>
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-2xl flex items-start gap-3 mb-6">
              <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-bold text-yellow-800">Двухфакторная аутентификация (2FA)</h4>
                <p className="text-sm text-yellow-700 mt-1">Защитите свой аккаунт, включив 2FA. При входе потребуется код из приложения-аутентификатора.</p>
                <button className="mt-3 bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors">Включить 2FA</button>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Смена пароля</h4>
              <input type="password" placeholder="Текущий пароль" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none" />
              <input type="password" placeholder="Новый пароль" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none" />
              <input type="password" placeholder="Подтвердите новый пароль" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none" />
              <button onClick={handleSave} className="bg-[#5A5A40] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#4A4A30] transition-colors mt-2">Обновить пароль</button>
            </div>
          </div>
        );
      case 'api':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold mb-6">Интеграции API</h3>
            <p className="text-gray-500 mb-6">Настройте ключи доступа для внешних сервисов.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">OpenAI API Key (для Нейро-Музы)</label>
                <input type="password" placeholder="sk-..." className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none font-mono" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Litres Publisher API</label>
                <input type="password" placeholder="Ключ интеграции" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none font-mono" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ridero API</label>
                <input type="password" placeholder="Ключ интеграции" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40]/20 outline-none font-mono" />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={handleSave} className="bg-[#5A5A40] text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
                {saved ? <CheckCircle size={18} /> : <Save size={18} />}
                {saved ? 'Сохранено' : 'Сохранить ключи'}
              </button>
            </div>
          </div>
        );
      case 'backup':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold mb-6">Резервное копирование</h3>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg">Локальный экспорт</h4>
                  <p className="text-sm text-gray-500">Скачать весь архив проектов в формате ZIP</p>
                </div>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-200 transition-colors">Скачать архив</button>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg">Синхронизация с Google Drive</h4>
                  <p className="text-sm text-gray-500">Автоматическое сохранение раз в сутки</p>
                </div>
                <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-medium hover:bg-blue-100 transition-colors">Подключить</button>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg">Синхронизация с Dropbox</h4>
                  <p className="text-sm text-gray-500">Автоматическое сохранение раз в сутки</p>
                </div>
                <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-medium hover:bg-blue-100 transition-colors">Подключить</button>
              </div>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold mb-6">Уведомления</h3>
            <div className="space-y-4">
              {[
                { id: 'n1', label: 'Новые комментарии от бета-ридеров', defaultChecked: true },
                { id: 'n2', label: 'Упоминания в проектах', defaultChecked: true },
                { id: 'n3', label: 'Отчеты анти-пиратства', defaultChecked: true },
                { id: 'n4', label: 'Напоминания о дедлайнах', defaultChecked: true },
                { id: 'n5', label: 'Новости и обновления платформы', defaultChecked: false },
              ].map(item => (
                <label key={item.id} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="checkbox" defaultChecked={item.defaultChecked} className="w-5 h-5 text-[#5A5A40] rounded focus:ring-[#5A5A40]" />
                  <span className="font-medium text-gray-700">{item.label}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={handleSave} className="bg-[#5A5A40] text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors">
                {saved ? <CheckCircle size={18} /> : <Save size={18} />}
                {saved ? 'Сохранено' : 'Сохранить настройки'}
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <SettingsIcon size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Системное ядро</h2>
            <p className="text-xs text-gray-400 italic">Глобальные настройки Librarium</p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-6xl mx-auto flex gap-8">
          {/* Sidebar */}
          <div className="w-1/3 shrink-0">
            <div className="bg-white rounded-[40px] border border-[#5A5A40]/10 shadow-sm overflow-hidden mb-8">
              <div className="p-8 border-b border-gray-50 flex flex-col items-center text-center bg-gray-50/50">
                <img 
                  src={profile?.photoURL || 'https://picsum.photos/seed/user/200/200'} 
                  className="w-24 h-24 rounded-[32px] border-4 border-white shadow-lg mb-4" 
                  alt="Profile" 
                />
                <h3 className="text-2xl font-bold mb-1">{profile?.displayName}</h3>
                <p className="text-gray-500 mb-4">{profile?.email}</p>
                <span className="bg-[#5A5A40] text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
                  Роль: {profile?.role || 'Автор'}
                </span>
              </div>

              <div className="p-4">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveTab(section.id)}
                    className={cn(
                      "w-full p-4 flex items-center gap-4 text-left transition-all rounded-2xl mb-1",
                      activeTab === section.id ? "bg-[#5A5A40] text-white shadow-md" : "hover:bg-gray-50 text-gray-700"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-xl",
                      activeTab === section.id ? "bg-white/20 text-white" : "bg-[#5A5A40]/5 text-[#5A5A40]"
                    )}>
                      <section.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold">{section.label}</h4>
                    </div>
                    <ChevronRight size={16} className={activeTab === section.id ? "text-white/50" : "text-gray-300"} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-red-50 rounded-[32px] border border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-100 p-2 rounded-xl text-red-600">
                  <Database size={20} />
                </div>
                <h4 className="font-bold text-red-900">Опасная зона</h4>
              </div>
              <p className="text-xs text-red-600/70 mb-4">Удаление аккаунта и всех связанных проектов. Это действие необратимо.</p>
              <button className="w-full bg-red-600 text-white px-4 py-3 rounded-xl text-sm font-bold hover:bg-red-700 transition-all shadow-md">
                Удалить данные
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            {activeTab ? (
              <div className="bg-white rounded-[40px] border border-[#5A5A40]/10 shadow-sm p-10 min-h-[500px]">
                {renderTabContent()}
              </div>
            ) : (
              <div className="bg-white/50 rounded-[40px] border border-[#5A5A40]/10 border-dashed flex items-center justify-center min-h-[500px] text-gray-400">
                <div className="text-center">
                  <SettingsIcon size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Выберите раздел настроек слева</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
