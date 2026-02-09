
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from '@google/genai';
import { ProcessingProject, LayoutElement } from '../types';

interface VerificationProps {
  activeProject: ProcessingProject;
  setActiveProject: React.Dispatch<React.SetStateAction<ProcessingProject>>;
}

const Verification: React.FC<VerificationProps> = ({ activeProject, setActiveProject }) => {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedElement, setSelectedElement] = useState<LayoutElement | null>(null);

  useEffect(() => {
    if (activeProject.imageData && activeProject.status === 'idle' && !activeProject.analysis) {
      runAIAnalysis();
    }
  }, [activeProject.imageData]);

  const runAIAnalysis = async () => {
    if (!activeProject.imageData) return;
    setAnalyzing(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = activeProject.imageData.split(',')[1];
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          {
            parts: [
              { inlineData: { data: base64Data, mimeType: 'image/png' } },
              { text: "Analyze this document layout. Identify all text blocks, headings, and images. Provide bounding boxes for each in [ymin, xmin, ymax, xmax] format where 0-1000 is the range for the image dimensions. Return a JSON array of elements." }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['text', 'heading', 'image', 'shape'] },
                content: { type: Type.STRING },
                bbox: { 
                  type: Type.ARRAY,
                  items: { type: Type.NUMBER }
                },
                confidence: { type: Type.NUMBER }
              },
              required: ['id', 'type', 'content', 'bbox', 'confidence']
            }
          }
        }
      });

      const analysis = JSON.parse(response.text) as LayoutElement[];
      setActiveProject(prev => ({
        ...prev,
        analysis,
        status: 'completed'
      }));
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-primary font-bold text-lg cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-icons-round">document_scanner</span>
            <span>OCR Studio</span>
          </div>
          <div className="h-6 w-px bg-slate-200 dark:border-slate-700 mx-2"></div>
          <div className="flex items-center gap-1 text-sm font-medium text-slate-500">
            <span>Project</span>
            <span className="material-icons-round text-sm">chevron_right</span>
            <span className="text-slate-900 dark:text-white truncate max-w-[200px]">{activeProject.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {analyzing && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-bold animate-pulse">
              <span className="material-icons text-sm">psychology</span>
              Gemini analyzing layout...
            </div>
          )}
          <button 
            onClick={() => navigate('/editor')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20"
          >
            <span>Confirm & Edit</span>
            <span className="material-icons-round text-sm">arrow_forward</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <aside className="w-16 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col items-center py-4 gap-4 overflow-y-auto custom-scrollbar">
          <div className="relative group cursor-pointer ring-2 ring-primary rounded">
            <img className="w-10 h-14 object-cover rounded border border-primary" src={activeProject.imageData || 'https://picsum.photos/seed/p1/40/56'} />
            <span className="absolute -bottom-1 -right-1 bg-primary text-[10px] text-white px-1 rounded">1</span>
          </div>
        </aside>

        <section className="flex-1 relative bg-slate-200 dark:bg-background-dark overflow-auto flex justify-center p-8 custom-scrollbar">
          <div className="relative shadow-2xl bg-white h-fit max-w-4xl">
            {activeProject.imageData ? (
              <img className="block w-full" src={activeProject.imageData} alt="Document" />
            ) : (
              <div className="w-[600px] h-[800px] bg-slate-100 flex items-center justify-center">No Image Loaded</div>
            )}
            
            {analyzing && <div className="scanner-line"></div>}

            {activeProject.analysis?.map((el) => (
              <div
                key={el.id}
                onClick={() => setSelectedElement(el)}
                className={`absolute border-2 transition-all cursor-pointer group hover:bg-primary/10 ${
                  selectedElement?.id === el.id ? 'border-primary bg-primary/5 ring-4 ring-primary/20' : 'border-primary/20'
                }`}
                style={{
                  top: `${el.bbox[0] / 10}%`,
                  left: `${el.bbox[1] / 10}%`,
                  height: `${(el.bbox[2] - el.bbox[0]) / 10}%`,
                  width: `${(el.bbox[3] - el.bbox[1]) / 10}%`
                }}
              >
                <div className="absolute -top-6 left-0 bg-primary text-white text-[8px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {el.type.toUpperCase()} ({Math.round(el.confidence * 100)}%)
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="w-96 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-full overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800">
            <button className="flex-1 py-3 text-sm font-semibold border-b-2 border-primary text-primary bg-primary/5">Verification</button>
            <button className="flex-1 py-3 text-sm font-medium text-slate-500">Log</button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
            {selectedElement ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Element Details</h3>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-full">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    <span className="text-[10px] font-bold uppercase">{Math.round(selectedElement.confidence * 100)}% Conf.</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Type</label>
                  <span className="text-sm font-bold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{selectedElement.type}</span>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Extracted Text</label>
                  <textarea 
                    className="w-full h-32 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-sm font-mono focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                    value={selectedElement.content}
                    onChange={(e) => {
                      const newContent = e.target.value;
                      setActiveProject(prev => ({
                        ...prev,
                        analysis: prev.analysis?.map(item => 
                          item.id === selectedElement.id ? { ...item, content: newContent } : item
                        )
                      }));
                      setSelectedElement({ ...selectedElement, content: newContent });
                    }}
                  />
                </div>
                <button className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  Regenerate Segment
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-40">
                <span className="material-icons text-6xl mb-4">near_me</span>
                <p className="text-sm font-medium">Select an element on the document to verify AI extractions</p>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
            <button 
              onClick={() => navigate('/editor')}
              className="w-full py-3 bg-primary text-white rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-icons-round text-base">check_circle</span>
              Approve All Layers
            </button>
          </div>
        </aside>
      </main>
      
      <footer className="h-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 flex items-center justify-between text-[10px] text-slate-500 font-bold tracking-widest uppercase">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span><span>AI Core v3.0</span></div>
          <div className="flex items-center gap-1.5"><span className="material-icons-round text-[12px]">security</span><span>Encrypted Processing</span></div>
        </div>
        <div>{activeProject.analysis?.length || 0} Elements Detected</div>
      </footer>
    </div>
  );
};

export default Verification;
