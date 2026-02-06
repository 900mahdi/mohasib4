
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Wallet, Mic, BarChart, Archive, ShieldQuestion, 
  RefreshCw, Gauge, Sun, Moon, LogOut, TrendingUp, 
  DollarSign, PieChart as PieIcon, Plus, Trash2,
  AlertCircle
} from 'lucide-react';
import { Role, FinancialYearData, CalculationResults, Debt } from '../types';
import FinancialInput from './FinancialInput';
import HealthGauge from './HealthGauge';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface MainDashboardProps {
  role: Role;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

const MainDashboard: React.FC<MainDashboardProps> = ({ role, isDarkMode, setIsDarkMode }) => {
  const [data, setData] = useState<FinancialYearData>({
    totalIncome: 0,
    personalExpenses: 0,
    generalExpenses: 0,
    workerWages: 0,
    cashInHand: 0,
    inventoryValue: 0,
    inventoryCurrency: 'DZD',
    inventoryExchangeRate: 1,
    debtsToUs: [],
    debtsByUs: [],
    goldPricePerGram: 12000, // Example Gold Price 24k
  });

  const [simulationMode, setSimulationMode] = useState(false);
  const [simInvestment, setSimInvestment] = useState(0);

  // Auto-fetch Nisab (Placeholder)
  useEffect(() => {
    // In a real app, fetch from gold price API
    console.log("Fetching Nisab...");
  }, []);

  const results = useMemo((): CalculationResults => {
    const d = simulationMode ? { ...data, totalIncome: data.totalIncome + simInvestment } : data;
    
    const expensesTotal = d.personalExpenses + d.generalExpenses + d.workerWages;
    const netProfit = d.totalIncome - expensesTotal;
    
    const inventoryLocal = d.inventoryValue * d.inventoryExchangeRate;
    const goodDebtsToUs = d.debtsToUs
      .filter(debt => !debt.isDoubtful)
      .reduce((acc, curr) => acc + curr.amount, 0);
    const totalDebtsByUs = d.debtsByUs.reduce((acc, curr) => acc + curr.amount, 0);
    
    const zakatBase = d.cashInHand + inventoryLocal + goodDebtsToUs - totalDebtsByUs;
    const nisabValue = d.goldPricePerGram * 85;
    const isZakatRequired = zakatBase >= nisabValue;
    const zakatDue = isZakatRequired ? zakatBase * 0.025 : 0;
    
    const expenseRatio = d.totalIncome > 0 ? (expensesTotal / d.totalIncome) * 100 : 0;

    return {
      netProfit,
      zakatBase,
      zakatDue,
      nisabValue,
      isZakatRequired,
      expenseRatio
    };
  }, [data, simulationMode, simInvestment]);

  const addDebt = (type: 'toUs' | 'byUs') => {
    const newDebt: Debt = { id: Math.random().toString(), amount: 0, description: '', isDoubtful: false };
    if (type === 'toUs') {
      setData(prev => ({ ...prev, debtsToUs: [...prev.debtsToUs, newDebt] }));
    } else {
      setData(prev => ({ ...prev, debtsByUs: [...prev.debtsByUs, newDebt] }));
    }
  };

  const updateDebt = (type: 'toUs' | 'byUs', id: string, fields: Partial<Debt>) => {
    setData(prev => ({
      ...prev,
      [type === 'toUs' ? 'debtsToUs' : 'debtsByUs']: prev[type === 'toUs' ? 'debtsToUs' : 'debtsByUs'].map(d => d.id === id ? { ...d, ...fields } : d)
    }));
  };

  const removeDebt = (type: 'toUs' | 'byUs', id: string) => {
    setData(prev => ({
      ...prev,
      [type === 'toUs' ? 'debtsToUs' : 'debtsByUs']: prev[type === 'toUs' ? 'debtsToUs' : 'debtsByUs'].filter(d => d.id !== id)
    }));
  };

  const pieData = [
    { name: 'صافي الربح', value: Math.max(0, results.netProfit), color: '#10b981' },
    { name: 'المصاريف العامة', value: data.generalExpenses, color: '#f59e0b' },
    { name: 'أجور العمال', value: data.workerWages, color: '#ef4444' },
    { name: 'المصاريف الشخصية', value: data.personalExpenses, color: '#6366f1' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-l dark:border-gray-800 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold dark:text-white">حصيلة التاجر</h1>
          </div>

          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold">
              <BarChart className="w-5 h-5" />
              الرئيسية
            </button>
            <button className="w-full flex items-center gap-3 p-3 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Archive className="w-5 h-5" />
              الأرشيف
            </button>
            <button 
              onClick={() => setSimulationMode(!simulationMode)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${simulationMode ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <RefreshCw className={`w-5 h-5 ${simulationMode ? 'animate-spin' : ''}`} />
              وضع المحاكاة
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t dark:border-gray-800 space-y-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-medium dark:text-gray-300">الوضع {isDarkMode ? 'الليلي' : 'النهاري'}</span>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold dark:text-white">أهلاً بك، {role === Role.MERCHANT ? 'أيها التاجر' : 'المحاسب'}</h2>
            <p className="text-gray-500 dark:text-gray-400">ملخص السنة المالية الحالية</p>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border dark:border-gray-800">
            <div className="text-left">
              <p className="text-xs text-gray-400">سعر الذهب (24ك)</p>
              <p className="font-bold text-emerald-600">{data.goldPricePerGram.toLocaleString()} د.ج/غ</p>
            </div>
            <div className="h-10 w-px bg-gray-200 dark:bg-gray-700 mx-2" />
            <div className="text-left">
              <p className="text-xs text-gray-400">النصاب الحالي</p>
              <p className="font-bold text-emerald-600">{results.nisabValue.toLocaleString()} د.ج</p>
            </div>
          </div>
        </header>

        {simulationMode && (
          <div className="mb-8 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3 text-orange-700 dark:text-orange-400">
              <AlertCircle className="w-6 h-6" />
              <div>
                <p className="font-bold">وضع المحاكاة مفعل (ماذا لو؟)</p>
                <p className="text-sm">هذه الأرقام غير محفوظة، تستخدم للتخطيط فقط.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">استثمار افتراضي:</label>
              <input 
                type="number"
                value={simInvestment}
                onChange={(e) => setSimInvestment(Number(e.target.value))}
                className="w-32 px-3 py-1 rounded-lg border dark:bg-gray-800 outline-none"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
              <div className="flex items-center gap-2 mb-6 text-emerald-600 font-bold border-b pb-4 dark:border-gray-800">
                <Wallet className="w-5 h-5" />
                البيانات السنوية الأساسية
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FinancialInput 
                  label="إجمالي الدخل السنوي" 
                  value={data.totalIncome} 
                  onChange={(v) => setData({...data, totalIncome: v})} 
                  disabled={role === Role.ACCOUNTANT}
                />
                <FinancialInput 
                  label="إجمالي المصاريف العامة" 
                  value={data.generalExpenses} 
                  onChange={(v) => setData({...data, generalExpenses: v})} 
                  disabled={role === Role.ACCOUNTANT}
                />
                <FinancialInput 
                  label="أجور العمال السنوية" 
                  value={data.workerWages} 
                  onChange={(v) => setData({...data, workerWages: v})} 
                  disabled={role === Role.ACCOUNTANT}
                />
                <FinancialInput 
                  label="المصاريف الشخصية" 
                  value={data.personalExpenses} 
                  onChange={(v) => setData({...data, personalExpenses: v})} 
                  disabled={role === Role.ACCOUNTANT}
                />
              </div>
            </section>

            <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
              <div className="flex items-center gap-2 mb-6 text-blue-600 font-bold border-b pb-4 dark:border-gray-800">
                <Archive className="w-5 h-5" />
                المخزون والسيولة
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FinancialInput 
                  label="السيولة النقدية" 
                  value={data.cashInHand} 
                  onChange={(v) => setData({...data, cashInHand: v})} 
                  disabled={role === Role.ACCOUNTANT}
                />
                <div className="space-y-1">
                  <label className="text-sm font-semibold mr-1 dark:text-gray-300">قيمة المخزون</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      value={data.inventoryValue}
                      onChange={(e) => setData({...data, inventoryValue: Number(e.target.value)})}
                      className="flex-1 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl border dark:border-gray-700"
                    />
                    <select 
                      value={data.inventoryCurrency}
                      onChange={(e) => setData({...data, inventoryCurrency: e.target.value})}
                      className="w-20 px-2 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl border dark:border-gray-700 text-sm"
                    >
                      <option value="DZD">DZD</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                  {data.inventoryCurrency !== 'DZD' && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs text-gray-500">سعر الصرف:</span>
                      <input 
                        type="number"
                        value={data.inventoryExchangeRate}
                        onChange={(e) => setData({...data, inventoryExchangeRate: Number(e.target.value)})}
                        className="w-20 px-2 py-1 bg-gray-50 dark:bg-gray-800 rounded-lg border dark:border-gray-700 text-xs"
                      />
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-emerald-600">ديون لنا</h3>
                  <button 
                    onClick={() => addDebt('toUs')}
                    className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {data.debtsToUs.map(debt => (
                    <div key={debt.id} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl space-y-2 border dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          placeholder="المبلغ"
                          className="w-24 px-2 py-1 bg-white dark:bg-gray-800 rounded border text-sm"
                          value={debt.amount}
                          onChange={(e) => updateDebt('toUs', debt.id, { amount: Number(e.target.value) })}
                        />
                        <input 
                          type="text" 
                          placeholder="الوصف"
                          className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 rounded border text-sm"
                          value={debt.description}
                          onChange={(e) => updateDebt('toUs', debt.id, { description: e.target.value })}
                        />
                        <button onClick={() => removeDebt('toUs', debt.id)}><Trash2 className="w-4 h-4 text-red-400" /></button>
                      </div>
                      <label className="flex items-center gap-2 text-xs">
                        <input 
                          type="checkbox" 
                          checked={debt.isDoubtful} 
                          onChange={(e) => updateDebt('toUs', debt.id, { isDoubtful: e.target.checked })}
                        />
                        <span className={debt.isDoubtful ? 'text-red-500 font-bold' : 'text-gray-500'}>مشكوك فيه (يُستثنى من الزكاة)</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-red-600">ديون علينا</h3>
                  <button 
                    onClick={() => addDebt('byUs')}
                    className="p-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {data.debtsByUs.map(debt => (
                    <div key={debt.id} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl flex items-center gap-2 border dark:border-gray-700">
                      <input 
                        type="number" 
                        placeholder="المبلغ"
                        className="w-24 px-2 py-1 bg-white dark:bg-gray-800 rounded border text-sm"
                        value={debt.amount}
                        onChange={(e) => updateDebt('byUs', debt.id, { amount: Number(e.target.value) })}
                      />
                      <input 
                        type="text" 
                        placeholder="الوصف"
                        className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 rounded border text-sm"
                        value={debt.description}
                        onChange={(e) => updateDebt('byUs', debt.id, { description: e.target.value })}
                      />
                      <button onClick={() => removeDebt('byUs', debt.id)}><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Dashboard & Charts */}
          <div className="space-y-8">
            <section className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl border dark:border-gray-800 sticky top-8">
              <div className="text-center mb-8">
                <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">صافي الربح السنوي</p>
                <div className={`text-5xl font-extrabold transition-colors ${results.netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {results.netProfit.toLocaleString()} <span className="text-2xl">د.ج</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold dark:text-emerald-400 flex items-center gap-2">
                      <ShieldQuestion className="w-5 h-5" />
                      الزكاة المستحقة
                    </span>
                    {results.isZakatRequired ? (
                      <span className="text-xs px-2 py-1 bg-emerald-500 text-white rounded-full">بلغ النصاب</span>
                    ) : (
                      <span className="text-xs px-2 py-1 bg-gray-400 text-white rounded-full">لم يبلغ النصاب</span>
                    )}
                  </div>
                  <div className="text-3xl font-black text-emerald-700 dark:text-emerald-300">
                    {results.zakatDue.toLocaleString()} <span className="text-lg">د.ج</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">وعاء الزكاة: {results.zakatBase.toLocaleString()} د.ج</p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold flex items-center gap-2 dark:text-white">
                    <Gauge className="w-5 h-5 text-indigo-500" />
                    المؤشرات الصحية
                  </h4>
                  <HealthGauge label="نسبة المصاريف إلى الدخل" value={results.expenseRatio} />
                  <p className="text-[10px] text-gray-400 leading-relaxed text-center italic">
                    * يتم حساب الصحة المالية بناءً على معايير: الربح &gt; 20% (أخضر)، المصاريف تقترب من التعادل (أصفر)، المصاريف &gt; 80% (أحمر).
                  </p>
                </div>

                <div className="h-64 mt-6">
                  <h4 className="font-bold mb-4 flex items-center gap-2 dark:text-white">
                    <PieIcon className="w-5 h-5 text-amber-500" />
                    توزيع الإيرادات
                  </h4>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {pieData.map(item => (
                    <div key={item.name} className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3">
                  <Archive className="w-5 h-5" />
                  أرشفة الحول وتصفير السنة
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainDashboard;
