
import React, { useState, useCallback } from 'react';
import { FileUploader } from './components/FileUploader';
import { Loader } from './components/Loader';
import { SrtDisplay } from './components/SrtDisplay';
import { transcribeAudio } from './services/geminiService';
import { HeaderIcon } from './components/icons';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [srtContent, setSrtContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64String = result.split(',')[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };
  
  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setSrtContent('');
    setError(null);
  };

  const handleGenerateSubtitles = useCallback(async () => {
    if (!file) {
      setError('请先选择一个文件。');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSrtContent('');

    try {
      setStatusMessage('正在读取文件...');
      const base64Audio = await fileToBase64(file);
      
      setStatusMessage('正在调用 AI 模型进行转录 (这可能需要几分钟)...');
      const generatedSrt = await transcribeAudio(base64Audio, file.type);
      
      setSrtContent(generatedSrt);
      setStatusMessage('');
    } catch (err) {
      console.error(err);
      setError('生成字幕时出错。请检查您的网络连接或文件格式，然后重试。');
    } finally {
      setIsLoading(false);
    }
  }, [file]);

  const handleReset = () => {
    setFile(null);
    setSrtContent('');
    setError(null);
    setIsLoading(false);
    setStatusMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <HeaderIcon />
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
              AI 字幕提取器
            </h1>
          </div>
          <p className="text-lg text-gray-400">
            上传视频或音频文件，自动生成中文字幕 (SRT 格式)。
          </p>
        </header>
        
        <main className="bg-gray-800/50 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700 backdrop-blur-sm">
          {!file && !isLoading && <FileUploader onFileSelect={handleFileSelect} />}

          {file && !isLoading && !srtContent && (
             <div className="text-center transition-all duration-300">
                <p className="text-lg mb-2 text-gray-300">已选择文件:</p>
                <p className="font-mono bg-gray-900/50 px-4 py-2 rounded-md text-teal-300 inline-block mb-6">{file.name}</p>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={handleReset}
                        className="px-6 py-3 rounded-lg bg-gray-600 hover:bg-gray-500 text-white font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-400"
                    >
                        选择其他文件
                    </button>
                    <button
                        onClick={handleGenerateSubtitles}
                        className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors shadow-lg shadow-blue-600/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
                    >
                        生成字幕
                    </button>
                </div>
            </div>
          )}

          {isLoading && <Loader message={statusMessage} />}
          
          {error && (
            <div className="text-center text-red-400 bg-red-900/30 p-4 rounded-lg">
              <p className="font-bold">发生错误</p>
              <p>{error}</p>
              <button
                onClick={handleReset}
                className="mt-4 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors"
              >
                重试
              </button>
            </div>
          )}

          {srtContent && !isLoading && (
            <SrtDisplay 
              content={srtContent} 
              fileName={file ? file.name.split('.').slice(0, -1).join('.') + '.srt' : 'subtitles.srt'}
              onReset={handleReset}
            />
          )}
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>由 Gemini AI 驱动</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
