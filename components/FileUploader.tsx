
import React, { useState, useCallback } from 'react';
import { UploadIcon } from './icons';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  const borderStyle = isDragging 
    ? 'border-blue-400' 
    : 'border-gray-600';

  return (
    <div
      className={`relative w-full p-8 sm:p-12 text-center bg-gray-900/50 rounded-xl border-2 border-dashed ${borderStyle} transition-all duration-300 ease-in-out cursor-pointer`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => document.getElementById('fileInput')?.click()}
    >
      <input
        type="file"
        id="fileInput"
        className="hidden"
        onChange={handleFileChange}
        accept="video/*,audio/*"
      />
      <div className="flex flex-col items-center justify-center text-gray-400">
        <UploadIcon />
        <p className="mt-4 text-xl font-semibold text-gray-200">
          拖放文件到此处
        </p>
        <p className="mt-1">或 <span className="text-blue-400 font-medium">点击浏览</span></p>
        <p className="mt-4 text-sm text-gray-500">
          支持视频和音频文件 (MP4, MOV, MP3, WAV, M4A...)
        </p>
      </div>
    </div>
  );
};
