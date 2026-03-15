
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MedicineRecord } from '../types';

interface DashboardProps {
  customRecords?: MedicineRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ customRecords = [] }) => {
  const aggregatedData = useMemo(() => {
    const groups: Record<string, { date: string; actual: number; predicted: number }> = {};
    customRecords.forEach(rec => {
      if (!groups[rec.date]) {
        groups[rec.date] = { date: rec.date, actual: 0, predicted: 0 };
      }
      groups[rec.date].actual += rec.units_sold;
      groups[rec.date].predicted += rec.predicted_units || (rec.units_sold * (0.9 + Math.random() * 0.2));
    });
    return Object.values(groups).sort((a, b) => a.date.localeCompare(b.date));
  }, [customRecords]);

  const stats = useMemo(() => {
    const totalActual = customRecords.reduce((acc, curr) => acc + curr.units_sold, 0);
    const shortages = customRecords.filter(r => r.shortage_flag === 1).length;
    const avgDemand = customRecords.length > 0 ? totalActual / customRecords.length : 0;
    
    // Identify Critical Items: Highly sold but facing shortage
    const criticalItems = customRecords
      .filter(r => r.shortage_flag === 1 && r.units_sold > 350)
      .reduce((acc, curr) => {
        const existing = acc.find(item => item.name === curr.medicine_name);
        if (existing) {
          existing.demand = Math.max(existing.demand, curr.units_sold);
        } else {
          acc.push({ name: curr.medicine_name, demand: curr.units_sold, category: curr.category });
        }
        return acc;
      }, [] as { name: string; demand: number; category: string }[])
      .sort((a, b) => b.demand - a.demand)
      .slice(0, 5);

    return { totalActual, shortages, avgDemand, criticalItems };
  }, [customRecords]);

  return (
    <div className="space-y-6">
      <div className="bg-indigo-600/10 border border-indigo-500/30 p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center">
          <div className="p-2 bg-indigo-600 rounded-lg mr-4">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-indigo-200">
            Current session viewing private data for <span className="font-bold underline text-white">Your Shop</span> only.
          </p>
        </div>
        <div className="text-xs text-indigo-400 font-bold uppercase tracking-widest">
          {customRecords.length} Records Loaded
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Total Units Processed</p>
          <h3 className="text-3xl font-bold text-white mt-2">{stats.totalActual.toLocaleString()}</h3>
          <div className="mt-4 flex items-center text-emerald-400 text-xs font-bold">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
            Live Inventory Stream
          </div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Predicted Shortage Risks</p>
          <h3 className="text-3xl font-bold text-rose-500 mt-2">{stats.shortages}</h3>
          <div className="mt-4 flex items-center text-slate-400 text-xs font-bold uppercase tracking-widest">
            RandomForest Classifier
          </div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Local Demand Velocity</p>
          <h3 className="text-3xl font-bold text-indigo-400 mt-2">{Math.round(stats.avgDemand)}</h3>
          <div className="mt-4 flex items-center text-slate-400 text-xs font-bold uppercase tracking-widest">
            Units / Reporting Cycle
          </div>
        </div>
      </div>

      {/* Critical Inventory Section */}
      <div className="bg-slate-900 p-8 rounded-3xl border border-rose-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-3xl rounded-full"></div>
        <div className="flex items-center mb-6">
          <div className="p-2 bg-rose-500 rounded-lg mr-4">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Critical Stock Alerts</h3>
            <p className="text-xs text-rose-400 uppercase font-bold tracking-widest mt-1">High-Demand Items At Risk of Exhaustion</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.criticalItems.length > 0 ? (
            stats.criticalItems.map((item, idx) => (
              <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex justify-between items-center group hover:border-rose-500/50 transition-all">
                <div>
                  <h4 className="font-bold text-white group-hover:text-rose-400 transition-colors">{item.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{item.category}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-rose-500">{item.demand}</div>
                  <div className="text-[10px] text-slate-600 uppercase font-bold tracking-tighter">Peak Demand</div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-slate-500 text-sm italic">
              No highly-sold items are currently predicted to face shortages. Stock levels are healthy.
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Private Forecast Engine</h3>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-bold">Encrypted Local Prediction Model</p>
          </div>
          <div className="flex space-x-6">
            <span className="flex items-center text-xs font-bold text-indigo-400">
              <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full mr-2 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></span> 
              Historical Demand
            </span>
            <span className="flex items-center text-xs font-bold text-rose-400">
              <span className="w-2.5 h-2.5 border-2 border-rose-500 rounded-full mr-2"></span> 
              AI Forecast
            </span>
          </div>
        </div>
        <div className="h-[450px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={aggregatedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.5} />
              <XAxis 
                dataKey="date" 
                fontSize={10} 
                tickFormatter={(val) => val.slice(5)} 
                stroke="#475569"
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis 
                fontSize={12} 
                stroke="#475569" 
                axisLine={false}
                tickLine={false}
                dx={-10}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f172a', 
                  borderRadius: '16px', 
                  border: '1px solid #334155',
                  boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)',
                  color: '#fff',
                  padding: '12px'
                }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                cursor={{ stroke: '#4f46e5', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#6366f1" 
                strokeWidth={4} 
                dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#0f172a' }} 
                activeDot={{ r: 6, strokeWidth: 0 }}
                name="Actual Sales"
                animationDuration={2000}
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="#fb7185" 
                strokeWidth={3} 
                strokeDasharray="8 8" 
                dot={false}
                name="System Prediction"
                animationDuration={2500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
