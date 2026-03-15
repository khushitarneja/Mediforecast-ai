
import React from 'react';

interface WelcomeProps {
  onGetStarted: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="flex items-center justify-between mb-24">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">MediForecast Pro</span>
          </div>
          <button 
            onClick={onGetStarted}
            className="text-sm font-bold text-slate-400 hover:text-white transition-colors"
          >
            Login
          </button>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-32">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900 border border-slate-800 mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="flex w-2 h-2 rounded-full bg-indigo-500 mr-3 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Next Gen Inventory AI</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Master Your Inventory with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Predictive Intelligence</span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700">
            The ultimate companion for modern shopkeepers. Predict medicine demand, prevent shortages, and maximize your pharmacy's efficiency with our secure, ML-powered platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-2xl shadow-indigo-500/20 transform transition-all active:scale-[0.98]"
            >
              Get Started Now
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-800 transition-all">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Demand Forecasting",
              desc: "Deep-learning algorithms analyze your local sales history to predict future demand cycles with 90%+ accuracy.",
              icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
              color: "indigo"
            },
            {
              title: "Shortage Prevention",
              desc: "Get early warning alerts before your critical medicines run out. Redirect stock based on regional heatmaps.",
              icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
              color: "rose"
            },
            {
              title: "Secure & Isolated",
              desc: "Your data is private. Every shopkeeper has an isolated database and custom-trained ML model instances.",
              icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              color: "emerald"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-slate-900/50 p-10 rounded-[2.5rem] border border-slate-800/50 hover:border-indigo-500/30 transition-all group">
              <div className={`w-14 h-14 bg-${feature.color}-600/10 rounded-2xl flex items-center justify-center mb-6 border border-${feature.color}-500/20 group-hover:scale-110 transition-transform`}>
                <svg className={`w-7 h-7 text-${feature.color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Welcome;
