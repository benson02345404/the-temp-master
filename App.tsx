
import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './screens/Dashboard';
import Workspace from './screens/Workspace';
import Editor from './screens/Editor';
import Verification from './screens/Verification';
import { ProcessingProject } from './types';

const App: React.FC = () => {
  const location = useLocation();
  const [activeProject, setActiveProject] = useState<ProcessingProject>({
    id: 'default',
    name: 'Untitled Project',
    status: 'idle'
  });

  const isSidebarHidden = location.pathname === '/editor' || location.pathname === '/verification';

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {!isSidebarHidden && <Sidebar />}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {location.pathname === '/dashboard' && <Header />}
        
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route 
              path="/workspace" 
              element={<Workspace activeProject={activeProject} setActiveProject={setActiveProject} />} 
            />
            <Route 
              path="/editor" 
              element={<Editor activeProject={activeProject} />} 
            />
            <Route 
              path="/verification" 
              element={<Verification activeProject={activeProject} setActiveProject={setActiveProject} />} 
            />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
