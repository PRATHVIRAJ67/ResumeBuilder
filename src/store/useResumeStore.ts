import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TemplateId = 'modern' | 'classic' | 'minimal' | 'executive';

export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  description: string;
}

export interface ResumeEducation {
  id: string;
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
}

export interface ResumeProject {
  id: string;
  name: string;
  description: string;
  bullets: string[];
}

export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github?: string;
  linkedin?: string;
  summary: string;
  skills: string[];
  skillGroups?: { label: string; items: string[] }[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  projects?: ResumeProject[];
  achievements?: string[];
}

export interface SavedResume {
  id: string;
  title: string;
  template: TemplateId;
  updatedAt: number;
  data: ResumeData;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

interface State {
  user: User | null;
  selectedTemplate: TemplateId;
  resumeData: ResumeData;
  pageCount: number;
  resumes: SavedResume[];
  setUser: (u: User | null) => void;
  setTemplate: (t: TemplateId) => void;
  updateData: (patch: Partial<ResumeData>) => void;
  setSkills: (s: string[]) => void;
  addExperience: () => void;
  updateExperience: (id: string, patch: Partial<ResumeExperience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, patch: Partial<ResumeEducation>) => void;
  removeEducation: (id: string) => void;
  setPageCount: (n: number) => void;
  saveCurrentAs: (title: string) => void;
  deleteResume: (id: string) => void;
  loadResume: (id: string) => void;
  resetData: () => void;
}

export const emptyResume: ResumeData = {
  fullName: 'Prathviraj Holla',
  title: 'Software Developer',
  email: 'prathviholla67@gmail.com',
  phone: '+91 8147099015',
  location: 'India',
  website: 'github.com/prathviraj67',
  github: 'github.com/prathviraj67',
  linkedin: 'linkedin.com/in/prathvirajholla',
  summary:
    'Software developer with strong experience in full-stack development, cloud technologies, and scalable systems. Passionate about building efficient, user-focused applications and solving real-world problems.',
  skills: [
    'C/C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL',
    'ReactJS', 'NodeJS', 'ExpressJS', 'NextJS', 'Flutter',
    'AWS', 'GCP', 'Cloudflare', 'Electron', 'Redis', 'WebSocket',
    'Prisma', 'Flask', 'NoSQL', 'MongoDB', 'Firebase', 'SQS', 'Supabase',
  ],
  skillGroups: [
    { label: 'Languages', items: ['C/C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { label: 'Technologies & Tools', items: ['ReactJS', 'NodeJS', 'ExpressJS', 'NextJS', 'Flutter', 'AWS', 'GCP', 'Cloudflare', 'Electron', 'Redis', 'WebSocket', 'Prisma', 'Flask', 'NoSQL', 'MongoDB', 'Firebase', 'SQS', 'Supabase'] },
  ],
  experience: [
    {
      id: 'e1',
      role: 'Software Developer Trainee',
      company: 'Neviton Softech Pvt Ltd',
      location: '',
      start: 'Jul 2025',
      end: 'Present',
      description:
        'Built a secure desktop printing system supporting multiple clients. Developed a full Training Management System with RBAC, dashboards, and tracking features.',
    },
    {
      id: 'e2',
      role: 'Software Developer Intern',
      company: 'Neviton Softech Pvt Ltd',
      location: '',
      start: 'Jan 2025',
      end: 'Jun 2025',
      description:
        'Built a scalable file processing system using S3, SQS, and DLQ. Developed live media capture and screen recording features. Integrated Mixpanel analytics dashboards.',
    },
    {
      id: 'e3',
      role: 'Software Developer Intern',
      company: 'Niveus Solutions',
      location: '',
      start: 'Nov 2023',
      end: 'Apr 2024',
      description:
        'Built a client dashboard to compare sales data using React.js, Node.js, and Google Looker Studio. Integrated a chatbot using BigQuery for insights. Reduced onboarding time by 15% via API integration. Developed a mobile banking app using FlutterFlow and Firebase.',
    },
  ],
  education: [
    {
      id: 'd1',
      degree: 'Bachelor of Engineering, Computer Science (CGPA 8.0)',
      school: 'SMVITM',
      location: '',
      start: 'Aug 2021',
      end: 'Feb 2025',
    },
  ],
  projects: [
    {
      id: 'p1',
      name: 'Venkatalaxmi Mess Web App',
      description: 'Full-stack food ordering platform with Razorpay integration, real-time admin dashboard. Scaled to 1000+ daily users.',
      bullets: [],
    },
  ],
  achievements: [
    "HackWave'23: 1st place (NITK Suratkal)",
    'EG AI Challenge: 2nd Runner-Up',
  ],
};

const uid = () => Math.random().toString(36).slice(2, 10);

export const useResumeStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      selectedTemplate: 'modern',
      resumeData: emptyResume,
      pageCount: 1,
      resumes: [],
      setUser: (user) => set({ user }),
      setTemplate: (selectedTemplate) => set({ selectedTemplate }),
      updateData: (patch) => set({ resumeData: { ...get().resumeData, ...patch } }),
      setSkills: (skills) => set({ resumeData: { ...get().resumeData, skills } }),
      addExperience: () =>
        set({
          resumeData: {
            ...get().resumeData,
            experience: [
              ...get().resumeData.experience,
              { id: uid(), role: '', company: '', location: '', start: '', end: '', description: '' },
            ],
          },
        }),
      updateExperience: (id, patch) =>
        set({
          resumeData: {
            ...get().resumeData,
            experience: get().resumeData.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        }),
      removeExperience: (id) =>
        set({
          resumeData: {
            ...get().resumeData,
            experience: get().resumeData.experience.filter((e) => e.id !== id),
          },
        }),
      addEducation: () =>
        set({
          resumeData: {
            ...get().resumeData,
            education: [
              ...get().resumeData.education,
              { id: uid(), degree: '', school: '', location: '', start: '', end: '' },
            ],
          },
        }),
      updateEducation: (id, patch) =>
        set({
          resumeData: {
            ...get().resumeData,
            education: get().resumeData.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        }),
      removeEducation: (id) =>
        set({
          resumeData: {
            ...get().resumeData,
            education: get().resumeData.education.filter((e) => e.id !== id),
          },
        }),
      setPageCount: (pageCount) => set({ pageCount }),
      saveCurrentAs: (title) => {
        const id = uid();
        set({
          resumes: [
            { id, title, template: get().selectedTemplate, updatedAt: Date.now(), data: get().resumeData },
            ...get().resumes,
          ],
        });
      },
      deleteResume: (id) => set({ resumes: get().resumes.filter((r) => r.id !== id) }),
      loadResume: (id) => {
        const r = get().resumes.find((x) => x.id === id);
        if (r) set({ resumeData: r.data, selectedTemplate: r.template });
      },
      resetData: () => set({ resumeData: emptyResume }),
    }),
    { name: 'resume-store-v2' }
  )
);
