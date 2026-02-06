
import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface FinancialInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  disabled?: boolean;
}

const FinancialInput: React.FC<FinancialInputProps> = ({ label, value, onChange, disabled }) => {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("متصفحك لا يدعم التعرف على الصوت.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      // Simple parsing: extract numbers from transcript
      const matches = transcript.match(/\d+/g);
      if (matches) {
        onChange(Number(matches.join('')));
      }
    };
    recognition.start();
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold mr-1 dark:text-gray-300">{label}</label>
      <div className="relative group">
        <input 
          type="number" 
          value={value === 0 ? '' : value}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={disabled}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all disabled:opacity-50 text-lg font-semibold"
          placeholder="0.00"
        />
        {!disabled && (
          <button 
            type="button"
            onClick={startListening}
            className={`absolute left-3 top-3 p-1.5 rounded-lg transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white dark:bg-gray-700 text-gray-400 hover:text-emerald-500'}`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
};

export default FinancialInput;
