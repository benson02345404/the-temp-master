
export type AppView = 'dashboard' | 'workspace' | 'editor' | 'verification';

export interface LayoutElement {
  id: string;
  type: 'text' | 'heading' | 'image' | 'shape';
  content: string;
  bbox: [number, number, number, number]; // [ymin, xmin, ymax, xmax] in 0-1000 scale
  confidence: number;
  fontInfo?: {
    family: string;
    size: string;
    weight: string;
  };
}

export interface ProcessingProject {
  id: string;
  name: string;
  imageData?: string; // base64
  analysis?: LayoutElement[];
  status: 'idle' | 'uploading' | 'analyzing' | 'completed';
}

export interface Project {
  id: string;
  name: string;
  status: 'completed' | 'processing' | 'pending';
  pages: number;
  size: string;
  thumbnail: string;
  progress?: number;
  formats: string[];
}

export interface StatItem {
  label: string;
  value: string;
  trend?: string;
  icon: string;
  color: string;
}
