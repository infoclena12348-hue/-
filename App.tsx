
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import DropZone from './components/DropZone';
import ComparisonView from './components/ComparisonView';
import { ImageState } from './types';
import { removeBackground } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<ImageState>({
    originalUrl: null,
    processedUrl: null,
    isProcessing: false,
    error: null,
  });

  const handleFileSelect = async (file: File) => {
    // Basic validation
    if (!file.type.startsWith('image/')) {
      setState(prev => ({ ...prev, error: "画像ファイルを選択してください。" }));
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      setState({
        originalUrl: base64,
        processedUrl: null,
        isProcessing: true,
        error: null,
      });

      try {
        const result = await removeBackground(base64, file.type);
        setState(prev => ({
          ...prev,
          processedUrl: result.imageUrl,
          isProcessing: false,
        }));
      } catch (err: any) {
        setState(prev => ({
          ...prev,
          isProcessing: false,
          error: err.message || "処理中にエラーが発生しました。",
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setState({
      originalUrl: null,
      processedUrl: null,
      isProcessing: false,
      error: null,
    });
  };

  const downloadImage = () => {
    if (!state.processedUrl) return;
    const link = document.createElement('a');
    link.href = state.processedUrl;
    link.download = `removed_bg_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-12">
      <Header />
      
      <main className="w-full max-w-5xl px-4 mt-8 flex flex-col items-center">
        {!state.originalUrl ? (
          <DropZone onFileSelect={handleFileSelect} />
        ) : (
          <div className="w-full space-y-6">
            <ComparisonView 
              original={state.originalUrl} 
              processed={state.processedUrl} 
              isProcessing={state.isProcessing} 
            />
            
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handleReset}
                className="px-6 py-2 border border-gray-300 rounded-full font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                新しい画像をアップロード
              </button>
              
              {state.processedUrl && (
                <button
                  onClick={downloadImage}
                  className="px-8 py-2 bg-blue-600 text-white rounded-full font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2"
                >
                  <DownloadIcon />
                  結果をダウンロード
                </button>
              )}
            </div>
          </div>
        )}

        {state.error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl w-full max-w-md text-center">
            {state.error}
          </div>
        )}
      </main>

      <footer className="mt-auto pt-12 text-gray-400 text-sm">
        Powered by Gemini 2.5 Flash
      </footer>
    </div>
  );
};

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);

export default App;
