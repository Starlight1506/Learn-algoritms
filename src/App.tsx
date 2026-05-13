/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Gamepad2, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft,
  X,
  Trophy,
  Info,
  Code2,
  Search,
  Zap,
  BrainCircuit,
  ListRestart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';
import { MODULES, Module } from './constants';

// --- Modules ---

const Introduction = () => (
  <div className="space-y-6">
    <div className="bg-yellow-100 p-10 rounded-[40px] border-4 border-gray-900 shadow-hard">
      <h3 className="text-3xl font-black text-gray-900 mb-4 uppercase tracking-tighter">Retsept va Algoritm 🍕</h3>
      <p className="text-xl font-bold text-gray-700 leading-relaxed">
        Algoritm xuddi pitsa tayyorlash retseptiga o'xshaydi! <br/>
        <span className="inline-block bg-orange-200 px-3 py-1 border-2 border-gray-900 mt-2 rounded-lg">1. Xamir tayyorlang.</span> <br/>
        <span className="inline-block bg-blue-200 px-3 py-1 border-2 border-gray-900 mt-2 rounded-lg">2. Sous surting.</span> <br/>
        <span className="inline-block bg-green-200 px-3 py-1 border-2 border-gray-900 mt-2 rounded-lg">3. Pishloq seping.</span>
      </p>
    </div>
    <div className="flex justify-center p-8">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }} 
        transition={{ repeat: Infinity, duration: 3 }}
        className="text-9xl filter drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)]"
      >
        🍕
      </motion.div>
    </div>
    <div className="bg-white p-8 rounded-3xl border-4 border-dashed border-gray-400">
      <h4 className="font-black text-gray-500 uppercase tracking-widest text-xs mb-2">Gemini'dan maslahat:</h4>
      <p className="text-gray-600 font-bold italic text-lg">
        "Bu xuddi kompyuterga tushunarli bo'lgan, lekin odamlar tilida yozilgan ko'rsatmalar."
      </p>
    </div>
  </div>
);

const Properties = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      { t: "Kiritish (Input)", d: "Algoritmga ma'lumot berishingiz kerak." },
      { t: "Chiqarish (Output)", d: "U albatta natija berishi kerak." },
      { t: "Aniqlik", d: "Har bir qadam tushunarli bo'lishi shart." },
      { t: "Cheklilik", d: "U abadiy davom etmasligi kerak." },
      { t: "Samaradorlik", d: "Har bir qadamni bajarish imkoni bo'lishi kerak." },
      { t: "Umumiylik", d: "Har xil o'xshash muammolarni yecha olishi kerak." }
    ].map((item, idx) => (
      <motion.div 
        key={idx}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: idx * 0.1 }}
        className="bg-green-100 p-6 rounded-3xl border-4 border-gray-900 shadow-hard"
      >
        <h4 className="font-black text-xl text-gray-900 mb-1">{item.t}</h4>
        <p className="text-sm font-bold text-gray-600">{item.d}</p>
      </motion.div>
    ))}
  </div>
);

const FindingMax = () => {
  const [numbers] = useState([101, 12, 144, 212, 98]);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [maxVal, setMaxVal] = useState(0);

  const startSimulation = () => {
    setCurrentIdx(0);
    setMaxVal(numbers[0]);
    let i = 1;
    const interval = setInterval(() => {
      if (i >= numbers.length) {
        clearInterval(interval);
        confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
        return;
      }
      setCurrentIdx(i);
      setMaxVal(prev => (numbers[i] > prev ? numbers[i] : prev));
      i++;
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4 justify-center flex-wrap">
        {numbers.map((n, i) => (
          <motion.div 
            key={i}
            animate={{ 
              scale: currentIdx === i ? 1.2 : 1,
              backgroundColor: currentIdx === i ? '#3B82F6' : '#FFFFFF',
              color: currentIdx === i ? 'white' : '#111827',
              borderColor: '#111827'
            }}
            className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl border-4 shadow-hard transition-all"
          >
            {n}
          </motion.div>
        ))}
      </div>
      <div className="text-center p-8 bg-blue-100 rounded-[40px] border-4 border-gray-900 shadow-hard">
        <p className="text-gray-900 font-black text-xl uppercase tracking-tighter">Hozirgi Maksimum: <span className="text-4xl text-blue-600 ml-2 drop-shadow-[2px_2px_0px_#000]">{maxVal}</span></p>
      </div>
      <button 
        onClick={startSimulation}
        className="w-full py-5 bg-blue-500 text-white border-4 border-gray-900 rounded-3xl font-black text-2xl hover:bg-blue-600 shadow-hard active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
      >
        ISHGA TUSHURISH!
      </button>
      <div className="bg-gray-900 text-green-400 p-6 rounded-2xl font-mono text-sm shadow-xl overflow-hidden relative group">
        <div className="absolute top-2 right-4 text-[10px] text-gray-500 font-sans uppercase font-bold tracking-widest">C++ Kod</div>
        <p><span className="text-pink-400">int</span> max_val = a[<span className="text-orange-400">0</span>];</p>
        <p><span className="text-pink-400">for</span> (<span className="text-pink-400">int</span> i = <span className="text-orange-400">1</span>; i &lt; n; i++) {'{'}</p>
        <p className="pl-4"><span className="text-pink-400">if</span> (a[i] &gt; max_val) max_val = a[i];</p>
        <p>{'}'}</p>
      </div>
    </div>
  );
};

const CashierGame = () => {
  const [target, setTarget] = useState(Math.floor(Math.random() * 99) + 1);
  const [current, setCurrent] = useState(0);
  const [coins, setCoins] = useState({ 25: 0, 10: 0, 5: 0, 1: 0 });
  const [message, setMessage] = useState("Tangalarni tanlab, qaytimni eng kam tahlitda bering!");

  const addCoin = (val: number) => {
    if (current + val > target) {
      setMessage("Oops! Juda ko'p bo'lib ketdi!");
      return;
    }
    setCurrent(prev => prev + val);
    setCoins(prev => ({ ...prev, [val]: prev[val as keyof typeof coins] + 1 }));
    
    if (current + val === target) {
      // Check if it's the optimal greedy solution
      let temp = target;
      const optimal = { 25: Math.floor(temp / 25), 10: 0, 5: 0, 1: 0 };
      temp %= 25;
      optimal[10] = Math.floor(temp / 10);
      temp %= 10;
      optimal[5] = Math.floor(temp / 5);
      temp %= 5;
      optimal[1] = temp;

      const userTotal = Object.values(coins).reduce((a, b) => a + b, 0) + 1;
      const optTotal = Object.values(optimal).reduce((a, b) => a + b, 0);

      if (userTotal === optTotal) {
        setMessage("Ajoyib! Siz haqiqiy ochko'z algoritm kabi eng kam tanga ishlatdingiz! 🎉");
        confetti();
      } else {
        setMessage(`To'g'ri, lekin ${optTotal} ta tanga bilan yechsa ham bo'lar edi. Yana urinib ko'ring!`);
      }
    }
  };

  const reset = () => {
    setTarget(Math.floor(Math.random() * 99) + 1);
    setCurrent(0);
    setCoins({ 25: 0, 10: 0, 5: 0, 1: 0 });
    setMessage("Yangi qaytim: " + target);
  };

  return (
    <div className="space-y-6">
      <div className="text-center bg-orange-100 p-8 rounded-[40px] border-4 border-gray-900 shadow-hard mb-8">
        <h3 className="text-6xl font-black text-gray-900 mb-2 drop-shadow-[4px_4px_0px_#fb923c]">{target} sent</h3>
        <p className="text-gray-600 font-black uppercase text-sm">Hozirgi summa: {current}</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[25, 10, 5, 1].map(val => (
          <button
            key={val}
            onClick={() => addCoin(val)}
            className="flex flex-col items-center p-4 bg-white border-4 border-gray-900 rounded-3xl hover:bg-orange-50 shadow-hard active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          >
            <div className="w-14 h-14 bg-orange-400 rounded-2xl border-4 border-gray-900 flex items-center justify-center text-white font-black text-2xl mb-2">
              {val}
            </div>
            <span className="text-xs font-black text-gray-900">{coins[val as keyof typeof coins]} ta</span>
          </button>
        ))}
      </div>

      <div className={cn(
        "p-6 rounded-3xl border-4 border-gray-900 text-center font-black text-lg transition-all shadow-hard",
        current === target ? "bg-green-400 text-white" : "bg-white text-gray-900"
      )}>
        {message}
      </div>

      <button onClick={reset} className="w-full flex items-center justify-center gap-2 py-4 text-gray-900 font-black uppercase text-sm hover:translate-y-[-2px] transition-transform underline">
        <ListRestart size={20} /> Qayta boshlash
      </button>
    </div>
  );
};

const BigOExplanation = () => (
  <div className="space-y-4">
    <div className="bg-indigo-50 p-4 rounded-2xl border-2 border-indigo-100">
      <h4 className="font-bold text-indigo-700 flex items-center gap-2">
        <Zap className="text-yellow-500" /> Algoritm Tezligi
      </h4>
      <p className="text-sm text-indigo-800 mt-2">
        Big-O bu algoritm qanchalik "kuchli" ekanligini bildiradi. 
        Ma'lumotlar ko'paysa, algoritm qanchalik sekinlashadi?
      </p>
    </div>

    <div className="space-y-3">
      <div className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm">
        <div className="text-2xl">⚡</div>
        <div>
          <p className="font-bold text-gray-700">O(1) - "Chaqmoq"</p>
          <p className="text-xs text-gray-500">Ma'lumot sonidan qat'iy nazar bir zumda bajariladi.</p>
        </div>
      </div>
      <div className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm">
        <div className="text-2xl">🍰</div>
        <div>
          <p className="font-bold text-gray-700">O(log n) - "Tort kesish"</p>
          <p className="text-xs text-gray-500">Binar qidiruv kabi: har safar muammoni yarmiga bo'ladi.</p>
        </div>
      </div>
      <div className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm">
        <div className="text-2xl">🚶</div>
        <div>
          <p className="font-bold text-gray-700">O(n) - "Piyoda"</p>
          <p className="text-xs text-gray-500">Chiziqli qidiruv: hamma narsani birma-bir ko'rib chiqadi.</p>
        </div>
      </div>
      <div className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm">
        <div className="text-2xl">🐢</div>
        <div>
          <p className="font-bold text-gray-700">O(n²) - "Toshbaqa"</p>
          <p className="text-xs text-gray-500">Pufakchali saralash: juda ko'p ishlashni talab qiladi.</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'learn' | 'game'>('home');
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

// --- Simulations ---

const SearchSecrets = () => {
  const [arr] = useState([1, 2, 3, 5, 6, 7, 8, 10, 12, 13, 15, 16, 18, 19, 20, 22]);
  const [target] = useState(19);
  const [linearIdx, setLinearIdx] = useState(-1);
  const [binaryRange, setBinaryRange] = useState({ low: 0, high: 15, current: -1 });

  const runLinear = () => {
    setLinearIdx(-1);
    let i = 0;
    const interval = setInterval(() => {
      if (i >= arr.length) {
        clearInterval(interval);
        return;
      }
      setLinearIdx(i);
      if (arr[i] === target) {
        clearInterval(interval);
        confetti();
        return;
      }
      i++;
    }, 200);
  };

  const runBinary = () => {
    setBinaryRange({ low: 0, high: 15, current: -1 });
    let low = 0;
    let high = arr.length - 1;
    const step = () => {
      if (low > high) return;
      const mid = Math.floor((low + high) / 2);
      setBinaryRange({ low, high, current: mid });
      if (arr[mid] === target) {
        confetti();
        return;
      }
      if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
      setTimeout(step, 800);
    };
    step();
  };

  return (
    <div className="space-y-8">
      <div className="bg-purple-50 p-6 rounded-3xl border-2 border-purple-100">
        <h4 className="font-bold text-purple-700 mb-4 flex items-center gap-2">
          <Search size={20} /> Chiziqli qidiruv
        </h4>
        <div className="flex flex-wrap gap-1 mb-4">
          {arr.map((n, i) => (
            <div key={i} className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold border transition-all",
              linearIdx === i ? "bg-red-500 text-white border-red-600 scale-110 shadow-lg shadow-red-200" : 
              (arr[i] === target && i <= linearIdx) ? "bg-green-500 text-white border-green-600" : "bg-white border-purple-100"
            )}>
              {n}
            </div>
          ))}
        </div>
        <button onClick={runLinear} className="w-full py-3 bg-purple-500 text-white rounded-xl font-bold hover:bg-purple-600 transition-colors">
          Qidirishni Boshlash
        </button>
      </div>

      <div className="bg-indigo-50 p-6 rounded-3xl border-2 border-indigo-100">
        <h4 className="font-bold text-indigo-700 mb-4 flex items-center gap-2">
          <Zap size={20} /> Binar qidiruv (Eng Tezi!)
        </h4>
        <div className="flex flex-wrap gap-1 mb-4">
          {arr.map((n, i) => (
            <div key={i} className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold border transition-all",
              binaryRange.current === i ? "bg-blue-600 text-white scale-125 z-10 shadow-lg shadow-blue-300" :
              (i >= binaryRange.low && i <= binaryRange.high) ? "bg-white border-indigo-300" : "bg-gray-100 border-transparent opacity-30"
            )}>
              {n}
            </div>
          ))}
        </div>
        <button onClick={runBinary} className="w-full py-3 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors">
          Aqlli Qidiruv
        </button>
      </div>
    </div>
  );
};

const SortingModule = () => {
  const [items, setItems] = useState([5, 3, 8, 1, 2, 4]);
  const [sorting, setSorting] = useState(false);
  const [compareIdx, setCompareIdx] = useState([-1, -1]);

  const bubbleSort = async () => {
    setSorting(true);
    let arr = [...items];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setCompareIdx([j, j + 1]);
        await new Promise(r => setTimeout(r, 600));
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setItems([...arr]);
        }
      }
    }
    setCompareIdx([-1, -1]);
    setSorting(false);
    confetti({ particleCount: 100, spread: 100 });
  };

  const resetSort = () => {
    setItems([5, 3, 8, 1, 2, 4]);
    setCompareIdx([-1, -1]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-center gap-4 h-48 bg-blue-50/50 rounded-3xl p-6">
        {items.map((val, i) => (
          <motion.div
            key={i}
            layout
            animate={{ 
              height: val * 20 + 20,
              backgroundColor: compareIdx.includes(i) ? '#F472B6' : '#3B82F6',
              scale: compareIdx.includes(i) ? 1.1 : 1
            }}
            className="w-12 rounded-t-xl flex items-end justify-center pb-2 text-white font-bold shadow-sm"
          >
            {val}
          </motion.div>
        ))}
      </div>
      <div className="flex gap-4">
        <button 
          disabled={sorting}
          onClick={bubbleSort}
          className="flex-1 py-4 bg-pink-500 text-white rounded-2xl font-bold text-lg hover:bg-pink-600 disabled:opacity-50 transition-all shadow-lg shadow-pink-200"
        >
          {sorting ? "Tartiblanmoqda..." : "Tartiblashni Boshlash"}
        </button>
        <button onClick={resetSort} className="p-4 bg-gray-100 text-gray-500 rounded-2xl hover:bg-gray-200">
          <ListRestart size={24} />
        </button>
      </div>
    </div>
  );
};


const renderModuleContent = (id: string) => {
    switch (id) {
      case 'intro': return <Introduction />;
      case 'properties': return <Properties />;
      case 'max': return <FindingMax />;
      case 'search': return <SearchSecrets />;
      case 'sort': return <SortingModule />;
      case 'greedy': return <CashierGame />;
      case 'bigo': return <BigOExplanation />;
      default: return (
        <div className="text-center py-10">
          <Info className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-500">Bu mavzu hali tayyorlanmoqda...</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#1E293B] selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b-8 border-gray-900 px-6 py-6 transition-all">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-blue-500 text-white p-4 rounded-2xl shadow-blue-hard border-4 border-gray-900">
              <Code2 size={32} />
            </div>
            <div>
              <h1 className="font-black text-3xl tracking-tighter uppercase leading-none">Algoritm Dunyosi</h1>
              <p className="text-xs uppercase font-black text-orange-500 tracking-widest mt-1">Sarguzashtli dasturlash</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-900 p-2 rounded-full border-4 border-gray-900 shadow-hard">
            <button 
              onClick={() => setActiveTab('home')}
              className={cn(
                "px-6 py-2 rounded-full font-black text-sm transition-all",
                activeTab === 'home' ? "bg-white text-gray-900" : "text-gray-400 hover:text-white"
              )}
            >
              ASOSIY
            </button>
            <button 
              onClick={() => setActiveTab('learn')}
              className={cn(
                "px-6 py-2 rounded-full font-black text-sm transition-all",
                activeTab === 'learn' ? "bg-white text-gray-900" : "text-gray-400 hover:text-white"
              )}
            >
              DARSLAR
            </button>
            <button 
              onClick={() => setActiveTab('game')}
              className={cn(
                "px-6 py-2 rounded-full font-black text-sm transition-all",
                activeTab === 'game' ? "bg-white text-gray-900" : "text-gray-400 hover:text-white"
              )}
            >
              O'YIN
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="relative overflow-hidden bg-white border-8 border-gray-900 rounded-[3rem] p-12 text-gray-900 shadow-hard-lg">
                <div className="relative z-10">
                  <h2 className="text-5xl md:text-6xl font-black mb-6 leading-[0.9] uppercase tracking-tighter">
                    Algoritmlar <br /><span className="text-blue-600">Dunyosi!</span>
                  </h2>
                  <p className="text-gray-600 text-xl font-bold max-w-md mb-10 leading-relaxed">
                    Kompyuterlar qanday o'ylaydi? Keling, buni qiziqarli o'yinlar va misollar orqali bilib olamiz!
                  </p>
                  <button 
                    onClick={() => setActiveTab('learn')}
                    className="bg-green-400 text-gray-900 px-10 py-5 rounded-full border-4 border-gray-900 font-black text-2xl hover:bg-green-300 transition-all shadow-[6px_6px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                  >
                    Boshladik!
                  </button>
                </div>
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-orange-400/20 rounded-full blur-3xl" />
                <div className="absolute right-12 bottom-12 text-gray-100 pointer-events-none">
                  <BrainCircuit size={200} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-yellow-400 border-4 border-gray-900 p-8 rounded-[2.5rem] shadow-hard transition-transform hover:-translate-y-1">
                  <h3 className="text-3xl font-black text-gray-900 mb-2 uppercase">O'rganing</h3>
                  <p className="text-gray-900 font-bold mb-6 opacity-80">Darsliklar va interaktiv namunalarni ko'ring.</p>
                  <div className="bg-white border-4 border-gray-900 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-900 shadow-hard">
                    <BookOpen size={32} />
                  </div>
                </div>
                <div className="bg-pink-400 border-4 border-gray-900 p-8 rounded-[2.5rem] shadow-hard transition-transform hover:-translate-y-1">
                  <h3 className="text-3xl font-black text-gray-900 mb-2 uppercase">O'yin o'yna</h3>
                  <p className="text-gray-900 font-bold mb-6 opacity-80">Bilimlaringizni amalda sinab ko'ring.</p>
                  <div className="bg-white border-4 border-gray-900 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-900 shadow-hard">
                    <Gamepad2 size={32} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'learn' && (
            <motion.div 
              key="learn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-gray-800">Mavzular</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MODULES.map((module) => {
                  const Icon = module.icon;
                  return (
                    <motion.button
                      key={module.id}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedModule(module)}
                      className="flex items-start gap-4 p-6 bg-white rounded-3xl border-4 border-gray-900 shadow-hard transition-all text-left group"
                    >
                      <div className={cn("p-4 rounded-2xl text-white border-4 border-gray-900 shadow-hard", module.color)}>
                        <Icon size={28} />
                      </div>
                      <div>
                        <h4 className="font-black text-xl text-gray-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">{module.title}</h4>
                        <p className="text-sm font-bold text-gray-500 leading-tight">{module.description}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[3rem] p-8 shadow-xl border-8 border-orange-50"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-500 text-white p-2 rounded-xl">
                  <Trophy size={20} />
                </div>
                <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tight">Kassir O'yini</h3>
              </div>
              <CashierGame />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Module Modal */}
      <AnimatePresence>
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-hard-lg overflow-hidden border-8 border-gray-900"
            >
              <div className={cn("px-10 py-8 text-white flex items-center justify-between border-b-4 border-gray-900 shadow-hard", selectedModule.color)}>
                <div className="flex items-center gap-4">
                  <selectedModule.icon size={36} className="drop-shadow-sm" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter">{selectedModule.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedModule(null)}
                  className="bg-gray-900 text-white p-3 rounded-2xl hover:bg-black transition-colors border-2 border-white/20"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-10 max-h-[60vh] overflow-y-auto">
                {renderModuleContent(selectedModule.id)}
              </div>
              <div className="p-8 bg-gray-50 border-t-4 border-gray-900 flex justify-end">
                <button 
                  onClick={() => setSelectedModule(null)}
                  className="bg-white border-4 border-gray-900 px-10 py-4 rounded-full font-black text-xl shadow-hard hover:translate-y-[-2px] active:translate-y-[2px] transition-all"
                >
                  Yopish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <footer className="mt-12 mb-8 flex flex-col items-center gap-8 border-t-8 border-gray-900 pt-12 max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
          <a 
            href="https://t.me/tiu_edu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-4 group hover:scale-105 transition-transform"
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl border-4 border-gray-900 shadow-hard flex items-center justify-center overflow-hidden relative">
              <img src="/tiu_logo.jpg" alt="TIU" className="w-full h-full object-cover z-10" onError={(e) => {
                e.currentTarget.style.display = 'none';
              }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-[#003366] p-1">
                <div className="flex flex-wrap justify-center gap-0.5 mb-1">
                   {[...Array(12)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-white rounded-full opacity-80" />)}
                </div>
                <span className="font-black text-[6px] text-center leading-[1.1]">TASHKENT<br/>INTERNATIONAL<br/>UNIVERSITY</span>
              </div>
            </div>
            <div>
              <h4 className="font-black text-2xl text-gray-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors leading-none">
                Tashkent <br /> International <br /> University
              </h4>
            </div>
          </a>

          <div className="flex flex-col items-center md:items-end gap-3 flex-1">
            <p className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-1">Creators:</p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4">
              <div className="flex items-center gap-4 bg-white border-2 border-gray-900 p-3 rounded-2xl shadow-hard hover:translate-y-[-2px] transition-all">
                <div className="w-10 h-10 bg-yellow-400 rounded-full border-2 border-gray-900 flex items-center justify-center font-black">AI</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Inomiddinov Asadxoja</p>
                  <a href="https://t.me/xoja1506" target="_blank" rel="noopener noreferrer" className="text-blue-500 text-xs font-black hover:underline">@xoja1506</a>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white border-2 border-gray-900 p-3 rounded-2xl shadow-hard hover:translate-y-[-2px] transition-all">
                <div className="w-10 h-10 bg-pink-400 rounded-full border-2 border-gray-900 flex items-center justify-center font-black">IB</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Islomov Bahram</p>
                  <a href="https://t.me/Baxa0103" target="_blank" rel="noopener noreferrer" className="text-blue-500 text-xs font-black hover:underline">@Baxa0103</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
