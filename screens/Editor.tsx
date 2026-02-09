
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProcessingProject } from '../types';

interface EditorProps {
  activeProject: ProcessingProject;
}

const Editor: React.FC<EditorProps> = ({ activeProject }) => {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(85);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="h-14 flex-shrink-0 border-b border-slate-200 dark:border-border-dark bg-white dark:bg-panel-dark flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-icons text-white text-xl">vector_polyline</span>
            </div>
            <span className="font-bold text-lg tracking-tight">Vectra<span className="text-primary">AI</span></span>
          </div>
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-border-dark mx-2"></div>
          <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
            <span>Projects</span>
            <span className="material-icons text-sm">chevron_right</span>
            <span className="text-slate-900 dark:text-white font-medium truncate max-w-[150px]">{activeProject.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-background-dark px-3 py-1.5 rounded-lg border border-slate-200 dark:border-border-dark">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-medium">Reconstructed</span>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-1.5 rounded-lg font-medium transition-colors shadow-lg shadow-primary/20">
            <span className="material-icons text-xl">ios_share</span>
            <span>Export SVG</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-14 border-r border-slate-200 dark:border-border-dark bg-white dark:bg-panel-dark flex flex-col items-center py-4 gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white shadow-sm"><span className="material-icons text-xl">near_me</span></button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-icons text-xl">edit</span></button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-icons text-xl">title</span></button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-icons text-xl">rectangle</span></button>
        </aside>

        <main className="flex-1 flex overflow-hidden bg-slate-50 dark:bg-background-dark relative">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-white/90 dark:bg-panel-dark/90 backdrop-blur-md border border-slate-200 dark:border-border-dark px-4 py-2 rounded-full shadow-xl flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button onClick={() => setZoom(z => Math.max(z - 10, 10))} className="hover:text-primary transition-colors"><span className="material-icons text-lg">zoom_out</span></button>
              <span className="text-xs font-bold min-w-[40px] text-center">{zoom}%</span>
              <button onClick={() => setZoom(z => Math.min(z + 10, 300))} className="hover:text-primary transition-colors"><span className="material-icons text-lg">zoom_in</span></button>
            </div>
            <div className="h-4 w-[1px] bg-slate-300 dark:bg-border-dark"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Preview Mode</span>
          </div>

          <div className="flex-1 flex flex-col overflow-hidden canvas-bg">
            <div className="flex-1 overflow-auto p-8 custom-scrollbar flex flex-col items-center">
              <div className="relative bg-white shadow-2xl h-[842px] w-[595px] flex-shrink-0 transition-transform duration-300 origin-top" style={{ transform: `scale(${zoom / 100})` }}>
                {activeProject.analysis?.map((el) => (
                  <div
                    key={el.id}
                    className="absolute border border-primary/20 hover:border-primary/50 flex items-center p-1 overflow-hidden"
                    style={{
                      top: `${el.bbox[0] / 10}%`,
                      left: `${el.bbox[1] / 10}%`,
                      height: `${(el.bbox[2] - el.bbox[0]) / 10}%`,
                      width: `${(el.bbox[3] - el.bbox[1]) / 10}%`
                    }}
                  >
                    {el.type === 'text' || el.type === 'heading' ? (
                      <span className={`${el.type === 'heading' ? 'font-bold text-xl' : 'text-sm'} text-slate-900 leading-none`}>
                        {el.content}
                      </span>
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                        <span className="material-icons text-slate-300">image</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <aside className="w-72 border-l border-slate-200 dark:border-border-dark bg-white dark:bg-panel-dark flex flex-col overflow-y-auto custom-scrollbar">
          <div className="p-4 border-b border-slate-200 dark:border-border-dark">
            <h3 className="text-xs font-bold uppercase tracking-wider opacity-60 mb-4">Properties</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-semibold text-slate-500 mb-1 block uppercase">Font Family</label>
                <div className="px-3 py-2 bg-slate-100 dark:bg-background-dark rounded-lg text-sm">Inter (AI Suggested)</div>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="p-4 flex items-center justify-between bg-slate-50/50 dark:bg-background-dark/50">
              <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Generated Layers</h3>
            </div>
            <div className="flex-1 p-2 space-y-1">
              {activeProject.analysis?.map(el => (
                <div key={el.id} className="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-[11px] font-medium cursor-pointer">
                  <span className="material-icons text-[14px] text-primary">
                    {el.type === 'text' ? 'segment' : el.type === 'heading' ? 'title' : 'image'}
                  </span>
                  <span className="truncate">{el.content.substring(0, 30)}...</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <footer className="h-8 border-t border-slate-200 dark:border-border-dark bg-white dark:bg-panel-dark flex items-center justify-between px-4 text-[10px] text-slate-500 uppercase font-medium">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span>Vector Engine Live</span>
          </div>
          <span>Selection: None</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Auto-save Active</span>
        </div>
      </footer>
    </div>
  );
};

export default Editor;
