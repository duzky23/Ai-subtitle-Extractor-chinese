
import React from 'react';

interface LoaderProps {
  message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-blue-400"></div>
      <p className="mt-6 text-lg font-medium text-gray-300">{message}</p>
      <p className="mt-2 text-sm text-gray-500">请耐心等待，这可能需要一些时间。</p>
    </div>
  );
};
