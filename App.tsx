
import React, { useState, useEffect } from 'react';
import { Shield, Lock, User, Eye, EyeOff } from 'lucide-react';
import MainDashboard from './components/MainDashboard';
import { Role } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>(Role.MERCHANT);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1234') { // Dummy pass
      setIsAuthenticated(true);
    } else {
      alert('كلمة مرور خاطئة');
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-700 p-4">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-100 dark:bg-emerald-900 p-4 rounded-full">
              <Shield className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2 dark:text-white">حصيلة التاجر</h1>
          <p className="text-gray-500 dark:text-gray-400 text-center mb-8">نظام الإدارة المالية والزكاة الذكي</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 mr-1 dark:text-gray-300">كلمة المرور</label>
              <div className="relative">
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all pr-10"
                  placeholder="••••••••"
                />
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <div className="flex gap-4 mb-4">
              <button 
                type="button"
                onClick={() => setRole(Role.MERCHANT)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-all ${role === Role.MERCHANT ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-transparent border-gray-200 dark:border-gray-700'}`}
              >
                <User className="w-4 h-4" />
                تاجر
              </button>
              <button 
                type="button"
                onClick={() => setRole(Role.ACCOUNTANT)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-all ${role === Role.ACCOUNTANT ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-transparent border-gray-200 dark:border-gray-700'}`}
              >
                <Eye className="w-4 h-4" />
                محاسب
              </button>
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-900/20"
            >
              دخول آمن
            </button>
          </form>
          
          <p className="mt-6 text-xs text-center text-gray-400">يدعم المصادقة البيومترية للأجهزة المتوافقة</p>
        </div>
      </div>
    );
  }

  return (
    <MainDashboard role={role} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
  );
};

export default App;
