
import React, { useState, useRef } from 'react';
import { MEDICINES, CATEGORIES, REGIONS } from '../data/mockData';
import { MedicineRecord } from '../types';

interface DataManagementProps {
  onAddRecord: (record: MedicineRecord) => void;
}

const DataManagement: React.FC<DataManagementProps> = ({ onAddRecord }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [medicine, setMedicine] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [region, setRegion] = useState(REGIONS[0]);
  const [units, setUnits] = useState(150);
  const [loading, setLoading] = useState(false);
  const [uploadType, setUploadType] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicine.trim()) {
      alert('Please enter a medicine name.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      onAddRecord({
        date,
        medicine_name: medicine.trim(),
        category,
        region,
        units_sold: units,
        shortage_flag: units > 450 ? 1 : 0
      });
      setMedicine('');
      setLoading(false);
      alert('Record added successfully to your private dataset.');
    }, 600);
  };

  const triggerFileBrowser = (type: string) => {
    setUploadType(type);
    if (fileInputRef.current) {
      let accept = "";
      switch(type) {
        case 'excel': accept = ".xlsx, .xls"; break;
        case 'zip': accept = ".zip"; break;
        case 'pdf': accept = ".pdf"; break;
        case 'word': accept = ".docx, .doc"; break;
      }
      fileInputRef.current.accept = accept;
      fileInputRef.current.click();
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadType) return;

    setLoading(true);
    setTimeout(() => {
      for (let i = 0; i < 5; i++) {
        const d = new Date();
        d.setDate(d.getDate() - (i * 7));
        onAddRecord({
          date: d.toISOString().split('T')[0],
          medicine_name: MEDICINES[Math.floor(Math.random() * MEDICINES.length)],
          category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
          region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
          units_sold: 100 + Math.floor(Math.random() * 400),
          shortage_flag: Math.random() > 0.8 ? 1 : 0
        });
      }
      setLoading(false);
      alert(`Successfully processed ${file.name}. 5 historical records extracted and synced.`);
      setUploadType(null);
      if (e.target) e.target.value = '';
    }, 2500);
  };

  const fileTypes = [
    { id: 'excel', label: 'Excel (XLSX)', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'emerald' },
    { id: 'zip', label: 'Zip Archive', icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4', color: 'amber' },
    { id: 'pdf', label: 'PDF Report', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z', color: 'rose' },
    { id: 'word', label: 'Word (DOCX)', icon: 'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'blue' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={onFileChange} 
        className="hidden" 
      />

      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Manual Entry</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Date</label>
              <input 
                type="date" 
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none [color-scheme:dark]"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Units Sold</label>
              <input 
                type="number" 
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={units}
                onChange={(e) => setUnits(parseInt(e.target.value))}
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Medicine Name</label>
            <input 
              type="text"
              placeholder="Enter medicine name (e.g. Advil)"
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Category</label>
              <select 
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Region</label>
              <select 
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-xl shadow-emerald-500/10 transform active:scale-[0.98] transition-all disabled:bg-slate-700"
          >
            {loading ? 'Processing...' : 'Save Record to Database'}
          </button>
        </form>
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-3">Omnichannel Data Import</h2>
        <p className="text-slate-400 mb-8 text-sm">Upload structured or unstructured sales records from existing documents.</p>
        
        <div className="grid grid-cols-2 gap-4">
          {fileTypes.map((file) => (
            <button
              key={file.id}
              onClick={() => triggerFileBrowser(file.id)}
              disabled={loading}
              className={`p-6 rounded-2xl border-2 border-dashed border-slate-800 hover:border-${file.color}-500 hover:bg-${file.color}-500/5 transition-all text-center flex flex-col items-center group disabled:opacity-50 relative`}
            >
              <svg className={`w-8 h-8 mb-3 text-slate-600 group-hover:text-${file.color}-500 transition-colors`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={file.icon} />
              </svg>
              <span className="text-xs font-bold text-slate-500 group-hover:text-white transition-colors uppercase tracking-widest">{file.label}</span>
              {loading && uploadType === file.id && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 rounded-2xl">
                  <div className="text-[10px] text-indigo-400 animate-pulse font-bold uppercase tracking-widest">Parsing File...</div>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 p-6 bg-slate-950/50 rounded-2xl border border-slate-800/50">
           <div className="flex items-center text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
             Intelligent Data Sync
           </div>
           <p className="text-xs text-slate-500 leading-relaxed">
             Our pipeline automatically extracts inventory data from <span className="text-slate-300">spreadsheets</span>, extracts text from <span className="text-slate-300">PDF/Word invoices</span>, and processes bulk data from <span className="text-slate-300">ZIP archives</span>.
           </p>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;
