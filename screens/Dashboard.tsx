
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Project, StatItem } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const stats: StatItem[] = [
    { label: 'Total Conversions', value: '1,284', trend: '+12%', icon: 'task_alt', color: 'primary' },
    { label: 'Processing Time', value: '4.2s', icon: 'speed', color: 'amber-500' },
    { label: 'OCR Accuracy', value: 'High', trend: '99.8%', icon: 'auto_fix_high', color: 'purple-500' },
  ];

  const projects: Project[] = [
    {
      id: '1',
      name: 'Architecture_Plan_V2.pdf',
      status: 'completed',
      pages: 24,
      size: '4.2 MB',
      thumbnail: 'https://picsum.photos/seed/arch/400/300',
      formats: ['SVG', 'DXF']
    },
    {
      id: '2',
      name: 'Marketing_Kit_Layout.pdf',
      status: 'processing',
      pages: 8,
      size: '12.8 MB',
      thumbnail: 'https://picsum.photos/seed/market/400/300',
      progress: 65,
      formats: []
    },
    {
      id: '3',
      name: 'Quarterly_Report_Graphs.pdf',
      status: 'completed',
      pages: 42,
      size: '8.1 MB',
      thumbnail: 'https://picsum.photos/seed/report/400/300',
      formats: ['AI', 'EPS']
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, Alex</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your PDF-to-Vector conversion pipelines.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-lg font-medium text-sm hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
            <span className="material-icons text-sm">file_download</span>
            Export Reports
          </button>
          <button 
            onClick={() => navigate('/workspace')}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20"
          >
            <span className="material-icons text-sm">add</span>
            New Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: i === 0 ? 'rgba(43, 140, 238, 0.2)' : i === 1 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(168, 85, 247, 0.2)', color: stat.color === 'primary' ? '#2b8cee' : stat.color }}>
                <span className="material-icons">{stat.icon}</span>
              </div>
              {stat.trend && (
                <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded">{stat.trend}</span>
              )}
            </div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.label}</h3>
            <p className="text-3xl font-bold mt-1">
              {stat.value}
              {stat.label === 'Processing Time' && <span className="text-lg font-normal opacity-50 ml-1">/ page</span>}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Recent Projects</h2>
        <a className="text-primary text-sm font-semibold hover:underline" href="#">View All Projects</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          onClick={() => navigate('/workspace')}
          className="group relative flex flex-col items-center justify-center p-8 bg-dashed border-2 border-dashed border-slate-300 dark:border-border-dark rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer h-full min-h-[320px]"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4">
            <span className="material-icons">upload_file</span>
          </div>
          <p className="font-bold text-sm">New Conversion</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-center">Drop your PDF here or click to browse</p>
        </div>

        {projects.map((project) => (
          <div 
            key={project.id} 
            className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all group cursor-pointer"
            onClick={() => navigate(project.status === 'completed' ? '/editor' : '/workspace')}
          >
            <div className="aspect-[4/3] relative bg-slate-100 dark:bg-white/5 overflow-hidden">
              {project.status === 'processing' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 dark:bg-surface-dark">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-3"></div>
                  <p className="text-xs font-medium opacity-60">Layout Recreation...</p>
                </div>
              ) : (
                <img alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={project.thumbnail} />
              )}
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 text-white text-[10px] font-bold rounded uppercase ${project.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                  {project.status}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm truncate">{project.name}</h3>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[11px] text-slate-400">{project.pages} pages • {project.size}</span>
                <button className="text-slate-400 hover:text-primary"><span className="material-icons text-lg">more_horiz</span></button>
              </div>
              {project.status === 'processing' ? (
                <div className="mt-4 w-full h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${project.progress}%` }}></div>
                </div>
              ) : (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-border-dark flex gap-2">
                  {project.formats.map(fmt => (
                    <button key={fmt} className="flex-1 py-2 text-[11px] font-bold bg-slate-100 dark:bg-white/5 rounded hover:bg-slate-200 dark:hover:bg-white/10 transition-colors uppercase tracking-wider">
                      {fmt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 dark:border-border-dark pt-10 pb-20">
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <span className="material-icons">help_outline</span>
          </div>
          <div>
            <h4 className="font-bold text-base">Need help with complex layouts?</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Our AI handles layered structures and complex font families. Check our advanced recreation guide.</p>
            <a className="text-primary text-sm font-semibold mt-2 inline-block hover:underline" href="#">Read Documentation →</a>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
            <span className="material-icons">auto_awesome</span>
          </div>
          <div>
            <h4 className="font-bold text-base">New API Version 2.4 Available</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Faster OCR processing and support for batch vectorization via webhooks is now live.</p>
            <a className="text-primary text-sm font-semibold mt-2 inline-block hover:underline" href="#">Update API Keys →</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
