import React, { useState } from 'react';
import { calculateProbability } from './services/geminiService';
import { UserInput, AnalysisResult, InflationLevel } from './types';
import { FIN_HACKER_TIPS, MONTHS } from './constants';
import { InputSlider } from './components/InputSlider';
import { ResultCard } from './components/ResultCard';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [tip, setTip] = useState<string>('');
  
  const [formData, setFormData] = useState<UserInput>({
    incomeLevel: 5,
    messiness: 5,
    monthsStored: 6,
    inflationPerception: InflationLevel.MEDIUM
  });

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const data = await calculateProbability(formData);
      setResult(data);
      // Pick random tip
      const randomTip = FIN_HACKER_TIPS[Math.floor(Math.random() * FIN_HACKER_TIPS.length)];
      setTip(randomTip);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setTip('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-frost-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-3xl"></div>
      </div>

      <header className="mb-8 z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-frost-400 mb-2 drop-shadow-lg">
          Зимняя Куртка 2.0
        </h1>
        <p className="text-frost-300 text-sm md:text-base opacity-80 max-w-md mx-auto">
          Калькулятор вероятности найти 100 рублей с учётом энтропии и инфляции.
        </p>
      </header>

      <main className="z-10 w-full max-w-2xl">
        {!result ? (
          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-700 rounded-3xl p-6 md:p-8 shadow-2xl transition-all">
            
            <InputSlider 
              label="Уровень дохода" 
              value={formData.incomeLevel}
              min={1} max={10}
              onChange={(v) => setFormData({...formData, incomeLevel: v})}
              descriptionLeft="Считаю копейки"
              descriptionRight="Деньги - бумага"
            />

            <InputSlider 
              label="Уровень хаоса в жизни" 
              value={formData.messiness}
              min={1} max={10}
              onChange={(v) => setFormData({...formData, messiness: v})}
              descriptionLeft="Аккуратист"
              descriptionRight="Торнадо"
            />

            <div className="mb-6">
              <label className="text-frost-100 font-semibold block mb-3">Когда повесил куртку?</label>
              <div className="grid grid-cols-2 gap-3">
                {MONTHS.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setFormData({...formData, monthsStored: m.value})}
                    className={`p-3 rounded-xl text-sm font-medium transition-all border ${
                      formData.monthsStored === m.value
                        ? 'bg-frost-600 border-frost-400 text-white shadow-lg shadow-frost-500/20'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="text-frost-100 font-semibold block mb-3">Твоя оценка инфляции</label>
              <div className="flex bg-slate-800 rounded-xl p-1 gap-1">
                {(['low', 'medium', 'high', 'hyper'] as const).map((level) => (
                   <button
                   key={level}
                   onClick={() => setFormData({...formData, inflationPerception: level})}
                   className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-medium transition-all capitalize ${
                     formData.inflationPerception === level
                       ? 'bg-red-500/80 text-white shadow-lg'
                       : 'text-slate-400 hover:text-white'
                   }`}
                 >
                   {level === 'low' ? 'Норм' : level === 'medium' ? 'Терпимо' : level === 'high' ? 'Высокая' : 'Жесть'}
                 </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-frost-600 to-blue-600 hover:from-frost-500 hover:to-blue-500 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Сканирую карманы...
                </>
              ) : (
                'Искать 100 рублей'
              )}
            </button>
          </div>
        ) : (
          <ResultCard result={result} finHackerTip={tip} onReset={handleReset} />
        )}
      </main>

      <footer className="mt-12 text-slate-500 text-xs z-10">
        <p>Powered by Gemini 2.5 Flash & FinHacker Wisdom</p>
      </footer>
    </div>
  );
}

export default App;