
import React from 'react';
import { DownloadIcon, ResetIcon } from './icons';

interface SrtDisplayProps {
  content: string;
  fileName: string;
  onReset: () => void;
}

export const SrtDisplay: React.FC<SrtDisplayProps> = ({ content, fileName, onReset }) => {
  
  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-center text-teal-300">字幕生成成功！</h2>
      <textarea
        readOnly
        value={content}
        className="w-full h-80 p-4 font-mono text-sm bg-gray-900/70 border border-gray-700 rounded-lg resize-y focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="SRT content will appear here..."
      />
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gray-600 hover:bg-gray-500 text-white font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-400"
        >
          <ResetIcon />
          处理新文件
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold transition-colors shadow-lg shadow-teal-600/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500"
        >
          <DownloadIcon />
          下载 .srt 文件
        </button>
      </div>
    </div>
  );
};
