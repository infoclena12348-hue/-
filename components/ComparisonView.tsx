
import React, { useState, useEffect } from 'react';

interface ComparisonViewProps {
  original: string | null;
  processed: string | null;
  isProcessing: boolean;
}

const statusMessages = [
  "画像を読み込んでいます...",
  "AIが被写体を解析中...",
  "境界線を特定しています...",
  "背景を除去しています...",
  "最終的な仕上げを行っています...",
];

const ComparisonView: React.FC<ComparisonViewProps> = ({ original, processed, isProcessing }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  // Simulated progress logic
  useEffect(() => {
    let progressInterval: number;
    let statusInterval: number;

    if (isProcessing) {
      setProgress(0);
      setStatusIndex(0);

      // Progress bar simulation: moves fast then slows down
      progressInterval = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) return prev;
          const increment = prev < 60 ? 1.5 : (prev < 85 ? 0.5 : 0.1);
          return Math.min(prev + increment, 95);
        });
      }, 100);

      // Status message rotation
      statusInterval = window.setInterval(() => {
        setStatusIndex((prev) => (prev < statusMessages.length - 1 ? prev + 1 : prev));
      }, 2000);
    } else if (processed) {
      setProgress(100);
    }

    return () => {
      window.clearInterval(progressInterval);
      window.clearInterval(statusInterval);
    };
  }, [isProcessing, processed]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* Original Image Card */}
      <div className="flex flex-col space-y-2">
        <span className="text-sm font-semibold text-gray-400 ml-1 uppercase tracking-wider">元の画像</span>
        <div className="bg-white p-3 rounded-3xl border border-gray-100 shadow-sm aspect-square overflow-hidden flex items-center justify-center relative group">
          {original && (
            <>
              <img 
                src={original} 
                alt="Original" 
                className={`max-w-full max-h-full object-contain rounded-xl transition-all duration-700 ${isProcessing ? 'opacity-50 blur-[2px] grayscale-[0.3]' : 'opacity-100'}`}
              />
              {isProcessing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent absolute top-1/2 -translate-y-1/2 animate-[scan_2s_ease-in-out_infinite]"></div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Result Image Card */}
      <div className="flex flex-col space-y-2">
        <span className="text-sm font-semibold text-gray-400 ml-1 uppercase tracking-wider">結果</span>
        <div className={`
          relative bg-white p-3 rounded-3xl border border-gray-100 shadow-sm aspect-square overflow-hidden flex items-center justify-center
          ${processed ? 'checkerboard' : ''}
        `}>
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center w-full h-full px-8 space-y-8 bg-white/40 backdrop-blur-sm">
              {/* Sophisticated Loading Animation */}
              <div className="relative flex items-center justify-center">
                {/* Outer ring */}
                <div className="absolute w-24 h-24 border-2 border-blue-100 rounded-full"></div>
                {/* Progress ring */}
                <svg className="w-24 h-24 -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="46"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * progress) / 100}
                    className="text-blue-600 transition-all duration-300 ease-out"
                  />
                </svg>
                {/* Center Pulse */}
                <div className="absolute w-16 h-16 bg-blue-600 rounded-full animate-pulse flex items-center justify-center shadow-lg shadow-blue-200">
                  <svg className="w-8 h-8 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Status and Progress Bar */}
              <div className="w-full space-y-3">
                <div className="flex justify-between items-end">
                  <p className="text-blue-700 font-bold text-sm transition-all duration-500">
                    {statusMessages[statusIndex]}
                  </p>
                  <span className="text-blue-600 font-mono text-xs font-bold">{Math.round(progress)}%</span>
                </div>
                
                {/* Progress Bar Track */}
                <div className="h-2 w-full bg-blue-50 rounded-full overflow-hidden border border-blue-100/50 shadow-inner">
                  {/* Progress Fill */}
                  <div 
                    className="h-full bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600 transition-all duration-300 ease-out relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute inset-0 w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-[progress-shine_1s_linear_infinite]"></div>
                  </div>
                </div>
              </div>
            </div>
          ) : processed ? (
            <img 
              src={processed} 
              alt="Processed" 
              className="max-w-full max-h-full object-contain rounded-xl animate-in fade-in zoom-in duration-700"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-200 space-y-2 opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <span className="text-xs font-bold tracking-widest uppercase">Result Preview</span>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-150px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(150px); opacity: 0; }
        }
        @keyframes progress-shine {
          from { background-position: 0 0; }
          to { background-position: 40px 0; }
        }
      `}</style>
    </div>
  );
};

export default ComparisonView;
