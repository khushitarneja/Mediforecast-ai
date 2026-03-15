
import React, { useState } from 'react';
import { REGIONS } from '../data/mockData';
import { PredictionResult } from '../types';
import { analyzeForecastingResults } from '../services/geminiService';

const PredictionForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [medicine, setMedicine] = useState('');
  const [region, setRegion] = useState(REGIONS[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [aiInsight, setAiInsight] = useState<string>('');

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicine.trim()) {
      alert('Please enter a medicine name to forecast.');
      return;
    }
    setLoading(true);
    
    setTimeout(async () => {
      const simulatedDemand = 200 + Math.floor(Math.random() * 400);
      const isShortage = simulatedDemand > 500;
      
      const newResult = {
        demand: simulatedDemand,
        isShortage,
        confidence: 0.85 + Math.random() * 0.1,
        explanation: `Based on regional historical trends for ${medicine} in ${region} during this period.`
      };
      
      setResult(newResult);
      const insight = await analyzeForecastingResults([], newResult);
      setAiInsight(insight);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Inference Simulator</h2>
        <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Medicine Name</label>
            <input 
              type="text"
              placeholder="Enter medicine to forecast..."
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Target Region</label>
            <select 
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            >
              {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Target Date</label>
            <input 
              type="date" 
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all [color-scheme:dark]"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <button 
              disabled={loading}
              className={`w-full py-3.5 rounded-xl font-bold text-white transition-all transform active:scale-95 ${loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-500/20'}`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Model...
                </span>
              ) : 'Run AI Inference'}
            </button>
          </div>
        </form>
      </div>

      {result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-6 duration-500">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-6">Model Output</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-5 bg-slate-800/50 rounded-2xl border border-slate-800">
                <span className="text-slate-400 font-medium">Estimated Demand</span>
                <span className="text-2xl font-bold text-white">{result.demand} <small className="text-xs text-slate-500 uppercase tracking-tighter ml-1">Units</small></span>
              </div>
              <div className={`flex justify-between items-center p-5 rounded-2xl border ${result.isShortage ? 'bg-rose-950/30 border-rose-900/50' : 'bg-emerald-950/30 border-emerald-900/50'}`}>
                <span className="text-slate-400 font-medium">Shortage Risk</span>
                <span className={`font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest ${result.isShortage ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'}`}>
                  {result.isShortage ? 'High Alert' : 'Stock Optimal'}
                </span>
              </div>
              <div className="p-5 bg-slate-800/50 rounded-2xl border border-slate-800">
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                  <span>Inference Confidence</span>
                  <span className="text-indigo-400">{Math.round(result.confidence * 100)}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(99,102,241,0.5)]" style={{ width: `${result.confidence * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-950 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
              <svg className="w-32 h-32 text-indigo-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex items-center mb-6">
              <div className="p-3 bg-indigo-900 rounded-2xl mr-4 shadow-inner">
                <svg className="w-6 h-6 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">AI Analyst Insight</h3>
            </div>
            <p className="text-indigo-100/90 leading-relaxed font-medium italic relative z-10">
              "{aiInsight || "Aggregating multi-source market variables for supply-chain optimization..."}"
            </p>
            <div className="mt-8 pt-6 border-t border-indigo-900/50 relative z-10">
              <h4 className="text-[10px] uppercase font-bold text-indigo-400 tracking-[0.2em] mb-3">Expert Action Plan</h4>
              <p className="text-sm text-indigo-200/80 leading-relaxed">
                {result.isShortage 
                  ? "Immediate restocking protocols suggested. Redirect surplus from 'Central' region to 'North' to mitigate patient impact." 
                  : "Trend maintains stability. Current reorder points (ROP) are sufficient for the next 14-day cycle."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionForm;
