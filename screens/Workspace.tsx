
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProcessingProject } from '../types';

interface WorkspaceProps {
  activeProject: ProcessingProject;
  setActiveProject: React.Dispatch<React.SetStateAction<ProcessingProject>>;
}

const Workspace: React.FC<WorkspaceProps> = ({ activeProject, setActiveProject }) => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setActiveProject({
          ...activeProject,
          name: file.name,
          imageData: base64,
          status: 'uploading'
        });
        startUploadSimulation();
      };
      reader.readAsDataURL(file);
    }
  };

  const startUploadSimulation = () => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  useEffect(() => {
    if (progress === 100 && activeProject.status === 'uploading') {
      setActiveProject(prev => ({ ...prev, status: 'idle' }));
      navigate('/verification');
    }
  }, [progress, activeProject.status, navigate, setActiveProject]);

  return (
    <div className="min-h-full flex flex-col">
      <header className="border-b border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <span className="material-icons text-white">layers</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">VectorFlow <span className="text-primary">OCR</span></h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">PDF to Vector Automation</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-4">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">System Status</span>
            <span className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Engine Ready
            </span>
          </div>
          <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <img alt="User" src="https://picsum.photos/seed/user1/32/32" />
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 py-8 flex flex-col gap-8 max-w-7xl">
        <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[500px]">
          {activeProject.status === 'uploading' ? (
            <div className="w-full max-w-md">
              <div className="mb-6 relative">
                <div className="w-24 h-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin mx-auto"></div>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">{progress}%</div>
              </div>
              <h2 className="text-xl font-bold mb-2">Ingesting Document...</h2>
              <p className="text-slate-500 mb-8">Preparing high-resolution buffer for AI layout analysis.</p>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 ring-8 ring-primary/5">
                <span className="material-icons text-4xl">cloud_upload</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Ready to Process</h2>
              <p className="text-slate-500 max-w-sm mb-10">Upload any PDF or image to extract layout geometry and convert to editable vector layers.</p>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*,.pdf" 
                onChange={handleFileChange} 
              />
              
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-10 py-4 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 flex items-center gap-3"
              >
                <span className="material-icons">add_photo_alternate</span>
                Select Document
              </button>
              
              <div className="mt-12 flex items-center gap-8 text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">
                <span className="flex items-center gap-2"><span className="material-icons text-xs">check_circle</span> 300 DPI Min</span>
                <span className="flex items-center gap-2"><span className="material-icons text-xs">check_circle</span> Multi-page PDF</span>
                <span className="flex items-center gap-2"><span className="material-icons text-xs">check_circle</span> Raster & Vector</span>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Workspace;
