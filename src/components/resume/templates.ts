import { TemplateId } from '@/store/useResumeStore';

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  description: string;
  premium: boolean;
  accent: string;
}

export const templates: TemplateMeta[] = [
  { id: 'modern', name: 'Modern', description: 'Clean indigo accents, perfect for product & design roles.', premium: false, accent: 'from-indigo-500 to-blue-500' },
  { id: 'minimal', name: 'Minimal', description: 'Quiet typography. Lots of whitespace. Maximum focus.', premium: false, accent: 'from-slate-400 to-slate-600' },
  { id: 'classic', name: 'Classic', description: 'Timeless serif layout for academia & finance.', premium: true, accent: 'from-amber-500 to-orange-600' },
  { id: 'executive', name: 'Executive', description: 'Bold dark header. For senior leaders & C-suite.', premium: true, accent: 'from-violet-600 to-fuchsia-600' },
];
