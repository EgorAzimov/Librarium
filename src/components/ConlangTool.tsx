import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Languages, Plus, Search, BookA, Volume2, Save, Trash2 } from 'lucide-react';

interface Word {
  id: string;
  word: string;
  translation: string;
  partOfSpeech: string;
  pronunciation: string;
  notes: string;
}

export default function ConlangTool() {
  const [words, setWords] = useState<Word[]>([
    { id: '1', word: 'Kael', translation: 'Свет', partOfSpeech: 'Существительное', pronunciation: '/keɪl/', notes: 'Корень для всех слов, связанных с магией' },
    { id: '2', word: 'Thar', translation: 'Идти', partOfSpeech: 'Глагол', pronunciation: '/θɑːr/', notes: 'Движение вперед' },
  ]);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newWord, setNewWord] = useState<Partial<Word>>({});

  const handleAdd = () => {
    if (newWord.word && newWord.translation) {
      setWords([...words, { ...newWord, id: Date.now().toString() } as Word]);
      setNewWord({});
      setShowAdd(false);
    }
  };

  const filteredWords = words.filter(w => 
    w.word.toLowerCase().includes(search.toLowerCase()) || 
    w.translation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#f5f5f0]">
      <header className="h-20 bg-white border-b border-[#5A5A40]/10 flex items-center justify-between px-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-[#5A5A40] p-2.5 rounded-2xl text-white">
            <Languages size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Лингвистический модуль</h2>
            <p className="text-xs text-gray-400 italic">Создание искусственных языков</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-[#5A5A40] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-[#4A4A30] transition-colors"
        >
          <Plus size={18} />
          Добавить слово
        </button>
      </header>

      <div className="flex-1 p-10 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Поиск по словарю..."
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
                type="text" placeholder="Слово" 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newWord.word || ''} onChange={e => setNewWord({...newWord, word: e.target.value})}
              />
              <input 
                type="text" placeholder="Перевод" 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newWord.translation || ''} onChange={e => setNewWord({...newWord, translation: e.target.value})}
              />
              <input 
                type="text" placeholder="Транскрипция" 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newWord.pronunciation || ''} onChange={e => setNewWord({...newWord, pronunciation: e.target.value})}
              />
              <select 
                className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                value={newWord.partOfSpeech || ''} onChange={e => setNewWord({...newWord, partOfSpeech: e.target.value})}
              >
                <option value="">Часть речи</option>
                <option value="Существительное">Существительное</option>
                <option value="Глагол">Глагол</option>
                <option value="Прилагательное">Прилагательное</option>
              </select>
              <textarea 
                placeholder="Заметки (этимология, использование)" 
                className="col-span-2 p-3 bg-gray-50 rounded-xl border border-gray-200 h-24 resize-none"
                value={newWord.notes || ''} onChange={e => setNewWord({...newWord, notes: e.target.value})}
              />
              <div className="col-span-2 flex justify-end gap-3">
                <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-xl">Отмена</button>
                <button onClick={handleAdd} className="px-4 py-2 bg-[#5A5A40] text-white rounded-xl flex items-center gap-2"><Save size={18}/> Сохранить</button>
              </div>
            </motion.div>
          )}

          <div className="grid gap-4">
            {filteredWords.map(word => (
              <motion.div 
                key={word.id}
                layout
                className="bg-white p-6 rounded-3xl border border-[#5A5A40]/10 shadow-sm flex items-start gap-6 group"
              >
                <div className="bg-[#5A5A40]/5 p-4 rounded-2xl text-[#5A5A40] shrink-0">
                  <BookA size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold font-serif">{word.word}</h3>
                    <span className="text-gray-400 font-mono text-sm">{word.pronunciation}</span>
                    <button className="text-gray-400 hover:text-[#5A5A40] transition-colors"><Volume2 size={16}/></button>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">{word.partOfSpeech}</span>
                    <span className="text-lg text-gray-700">{word.translation}</span>
                  </div>
                  <p className="text-gray-500 text-sm italic">{word.notes}</p>
                </div>
                <button 
                  onClick={() => setWords(words.filter(w => w.id !== word.id))}
                  className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
            {filteredWords.length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <Languages size={48} className="mx-auto mb-4 opacity-20" />
                <p>Слова не найдены</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
