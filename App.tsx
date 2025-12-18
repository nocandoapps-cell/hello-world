
import React, { useState, useEffect } from 'react';
import { WelcomeCard } from './components/WelcomeCard';
import { GreetingList } from './components/GreetingList';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate a brief loading sequence for a polished mobile app feel
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-full bg-blue-600 transition-all duration-500">
        <div className="animate-bounce">
          <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <h1 className="mt-4 text-white text-xl font-bold tracking-tight">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 md:max-w-md md:mx-auto md:shadow-2xl md:relative">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 pt-10">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-extrabold text-slate-800">Hi There!</h1>
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-xs font-bold text-blue-600">JS</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-4 py-6 overflow-y-auto pb-20">
        <WelcomeCard />
        
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 px-1">
            Say Hello in Different Languages
          </h2>
          <GreetingList />
        </div>
      </main>

      {/* Persistent Call-to-Action / Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 safe-area-bottom md:max-w-md md:left-1/2 md:-translate-x-1/2">
        <div className="flex justify-around items-center h-16 px-4">
          <button className="flex flex-col items-center justify-center text-blue-600">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-[10px] font-medium mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-[10px] font-medium mt-1">Chat</span>
          </button>
          <button className="flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-[10px] font-medium mt-1">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
