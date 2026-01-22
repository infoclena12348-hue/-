
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100 py-6 px-4 flex flex-col items-center">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shadow-sm">
          {/* Paintbrush Icon matching the user provided image style */}
          <svg width="36" height="36" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M447.3 31.7c-21.1-21.1-55.3-21.1-76.4 0L135.5 267.1l111.8 111.8L482.7 143.5c21.1-21.1 21.1-55.3 0-76.4L447.3 31.7z" fill="#FFA07A" />
            <path d="M135.5 267.1L45.4 357.2c-31.1 31.1-31.1 81.5 0 112.6l1.4 1.4c31.1 31.1 81.5 31.1 112.6 0l90.1-90.1-114-114z" fill="#FFF5EE" />
            <path d="M45.4 357.2c-15.6 15.6-23.4 36-23.4 56.3s7.8 40.7 23.4 56.3l1.4 1.4c15.6 15.6 36 23.4 56.3 23.4s40.7-7.8 56.3-23.4l-114-114z" fill="#FF4D4D" />
            <path d="M370.9 63.4L208.7 225.6l31.8 31.8L402.7 95.2 370.9 63.4z" fill="rgba(0,0,0,0.05)" />
          </svg>
        </div>
        <h1 className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
          背景削除ツール
        </h1>
      </div>
      <p className="mt-2 text-gray-500 text-center max-w-lg font-medium">
        AIの力で数秒で背景を削除。高品質な画像をワンクリックで。
      </p>
    </header>
  );
};

export default Header;
