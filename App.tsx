
import React, { useState, useEffect } from 'react';
import { ViewType, User, MedicineRecord } from './types';
import Dashboard from './components/Dashboard';
import DataManagement from './components/DataManagement';
import PythonSource from './components/PythonSource';
import Auth from './components/Auth';
import Welcome from './components/Welcome';
import { MOCK_RECORDS } from './data/mockData';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [userRecords, setUserRecords] = useState<MedicineRecord[]>([]);

  // Load user records when user logs in
  useEffect(() => {
    if (user) {
      // Simulate fetching private data from SQLite
      const filtered = MOCK_RECORDS.filter((_, idx) => idx % 2 === 0).slice(0, 15);
      setUserRecords(filtered);
    } else {
      setUserRecords([]);
    }
  }, [user]);

  const handleAddRecord = (record: MedicineRecord) => {
    setUserRecords(prev => [record, ...prev]);
  };

  const handleLogin = (newUser: User) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    setShowAuth(false);
    setActiveView(ViewType.DASHBOARD);
  };

  // Flow: Welcome -> Auth -> App
  if (!user && !showAuth) {
    return <Welcome onGetStarted={() => setShowAuth(true)} />;
  }

  if (!user && showAuth) {
    return (
      <div className="bg-slate-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-start">
          <button 
            onClick={() => setShowAuth(false)}
            className="flex items-center text-slate-500 hover:text-white transition-colors text-sm font-bold"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>
        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">MediForecast Pro</h1>
              <div className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                Shopkeeper: <span className="text-indigo-400 ml-1">{user?.username}</span>
              </div>
            </div>
          </div>

          <nav className="flex items-center space-x-1 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800/50">
            {[
              { id: ViewType.DASHBOARD, label: 'Insights', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
              { id: ViewType.DATA_MANAGEMENT, label: 'Inventory', icon: 'M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' },
              { id: ViewType.PYTHON_SOURCE, label: 'Backend Source', icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as ViewType)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeView === tab.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/10' 
                    : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tab.icon} />
                </svg>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
            <div className="w-px h-6 bg-slate-800 mx-2"></div>
            <button 
              onClick={handleLogout}
              className="p-2.5 text-slate-500 hover:text-rose-400 transition-colors rounded-xl"
              title="Logout"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="animate-in fade-in duration-500">
          {activeView === ViewType.DASHBOARD && <Dashboard customRecords={userRecords} />}
          {activeView === ViewType.DATA_MANAGEMENT && <DataManagement onAddRecord={handleAddRecord} />}
          {activeView === ViewType.PYTHON_SOURCE && <PythonSource />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-10 px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <p className="font-bold text-slate-400">MediForecast Pro Architecture</p>
            <p className="max-w-sm text-center md:text-left text-xs leading-relaxed">
              Proprietary shopkeeper intelligence platform. Each account is isolated with dedicated training cycles and encrypted storage.
            </p>
          </div>
          <div className="flex space-x-8 mt-6 md:mt-0 font-bold uppercase tracking-widest text-[10px]">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">GCP Billing</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
