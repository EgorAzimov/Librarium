import React from 'react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { BookOpen, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Auth() {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#f5f5f0] font-serif">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-12 rounded-[32px] shadow-xl max-w-md w-full text-center border border-[#5A5A40]/10"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-[#5A5A40] p-4 rounded-full text-white">
            <BookOpen size={48} />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-[#1a1a1a] mb-2 tracking-tight">Librarium</h1>
        <p className="text-[#5A5A40] italic mb-8">Codex Suite</p>
        
        <div className="space-y-6">
          <p className="text-sm text-gray-600 leading-relaxed">
            Добро пожаловать в единую экосистему для авторов, редакторов и издателей. 
            Войдите, чтобы начать работу над вашим следующим шедевром.
          </p>
          
          <button
            onClick={handleLogin}
            className="w-full bg-[#5A5A40] hover:bg-[#4a4a35] text-white font-medium py-4 px-6 rounded-full transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl active:scale-95"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6 bg-white rounded-full p-1" alt="Google" />
            Войти через Google
          </button>
          
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-8">
            <ShieldCheck size={14} />
            <span>Безопасный вход через Google Auth</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
