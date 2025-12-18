
import React from 'react';

export const WelcomeCard: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-xl">
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-2">Hello, World!</h3>
        <p className="text-blue-100 text-sm leading-relaxed mb-4">
          Welcome to your new mobile application environment. This simple screen demonstrates a high-quality React layout designed for mobile devices.
        </p>
        <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all active:scale-95">
          Get Started
        </button>
      </div>
      
      {/* Decorative blobs */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
    </div>
  );
};
