
import React, { useState } from 'react';

interface Greeting {
  lang: string;
  text: string;
  icon: string;
}

const greetings: Greeting[] = [
  { lang: 'English', text: 'Hello World', icon: '🇺🇸' },
  { lang: 'Spanish', text: 'Hola Mundo', icon: '🇪🇸' },
  { lang: 'French', text: 'Bonjour le Monde', icon: '🇫🇷' },
  { lang: 'Japanese', text: 'こんにちは世界', icon: '🇯🇵' },
  { lang: 'German', text: 'Hallo Welt', icon: '🇩🇪' },
  { lang: 'Hindi', text: 'नमस्ते दुनिया', icon: '🇮🇳' },
];

export const GreetingList: React.FC = () => {
  const [lastClicked, setLastClicked] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {greetings.map((item) => (
        <div 
          key={item.lang}
          onClick={() => setLastClicked(item.lang)}
          className={`
            flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.98]
            ${lastClicked === item.lang 
              ? 'bg-blue-50 border-blue-200 ring-2 ring-blue-100' 
              : 'bg-white border-slate-100 hover:border-blue-100 shadow-sm'}
          `}
        >
          <div className="flex items-center space-x-4">
            <div className="text-2xl w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full">
              {item.icon}
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-tight">{item.lang}</p>
              <p className="text-base font-bold text-slate-800">{item.text}</p>
            </div>
          </div>
          
          <div className="text-blue-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      ))}
      
      {lastClicked && (
        <div className="mt-4 p-3 bg-green-50 border border-green-100 rounded-xl text-center">
          <p className="text-sm font-medium text-green-700 animate-pulse">
            You selected {lastClicked}!
          </p>
        </div>
      )}
    </div>
  );
};
