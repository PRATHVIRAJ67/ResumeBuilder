import { ResumeData, TemplateId } from '@/store/useResumeStore';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface Props {
  data: ResumeData;
  template: TemplateId;
}

export const ResumePreview = ({ data, template }: Props) => {
  if (template === 'classic') return <ClassicTemplate data={data} />;
  if (template === 'minimal') return <MinimalTemplate data={data} />;
  if (template === 'executive') return <ExecutiveTemplate data={data} />;
  return <ModernTemplate data={data} />;
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-900 mb-3 pb-1.5 border-b border-slate-200">
    {children}
  </h2>
);

const ModernTemplate = ({ data }: { data: ResumeData }) => (
  <div className="font-sans text-slate-800 text-[12px] leading-relaxed p-12">
    {/* Header */}
    <header className="mb-7">
      <h1 className="text-[28px] font-bold tracking-tight text-slate-900 leading-tight">
        {data.fullName || 'Your Name'}
      </h1>
      <p className="mt-1 text-[14px] text-indigo-600 font-medium">{data.title}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-600">
        {data.email && <span className="inline-flex items-center gap-1.5"><Mail className="h-3 w-3" /> {data.email}</span>}
        {data.phone && <span className="inline-flex items-center gap-1.5"><Phone className="h-3 w-3" /> {data.phone}</span>}
        {data.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {data.location}</span>}
        {data.github && <span className="inline-flex items-center gap-1.5"><Globe className="h-3 w-3" /> {data.github}</span>}
        {data.linkedin && <span className="inline-flex items-center gap-1.5"><Globe className="h-3 w-3" /> {data.linkedin}</span>}
      </div>
    </header>

    {data.summary && (
      <section className="mb-6">
        <SectionTitle>Profile</SectionTitle>
        <p className="text-slate-700">{data.summary}</p>
      </section>
    )}

    {data.experience.length > 0 && (
      <section className="mb-6">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-4">
          {data.experience.map((e) => (
            <div key={e.id}>
              <div className="flex justify-between items-baseline gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900 text-[13px]">{e.role || 'Role'}</h3>
                  <p className="text-slate-600 text-[12px]">{e.company}{e.location && ` · ${e.location}`}</p>
                </div>
                <span className="text-[11px] text-slate-500 whitespace-nowrap font-medium">
                  {e.start} {e.end && `– ${e.end}`}
                </span>
              </div>
              {e.description && <p className="mt-1.5 text-slate-700">{e.description}</p>}
            </div>
          ))}
        </div>
      </section>
    )}

    {data.projects && data.projects.length > 0 && (
      <section className="mb-6">
        <SectionTitle>Projects</SectionTitle>
        <div className="space-y-3">
          {data.projects.map((p) => (
            <div key={p.id}>
              <h3 className="font-semibold text-slate-900 text-[13px]">{p.name}</h3>
              {p.description && <p className="mt-0.5 text-slate-700">{p.description}</p>}
            </div>
          ))}
        </div>
      </section>
    )}

    {data.education.length > 0 && (
      <section className="mb-6">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-3">
          {data.education.map((e) => (
            <div key={e.id} className="flex justify-between items-baseline gap-3">
              <div>
                <h3 className="font-semibold text-slate-900 text-[13px]">{e.degree}</h3>
                <p className="text-slate-600 text-[12px]">{e.school}{e.location && ` · ${e.location}`}</p>
              </div>
              <span className="text-[11px] text-slate-500 whitespace-nowrap font-medium">
                {e.start} {e.end && `– ${e.end}`}
              </span>
            </div>
          ))}
        </div>
      </section>
    )}

    {(data.skillGroups && data.skillGroups.length > 0) ? (
      <section className="mb-6">
        <SectionTitle>Skills</SectionTitle>
        <div className="space-y-2">
          {data.skillGroups.map((g) => (
            <div key={g.label} className="text-[12px]">
              <span className="font-semibold text-slate-900">{g.label}: </span>
              <span className="text-slate-700">{g.items.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>
    ) : data.skills.length > 0 && (
      <section className="mb-6">
        <SectionTitle>Skills</SectionTitle>
        <div className="flex flex-wrap gap-1.5">
          {data.skills.map((s) => (
            <span key={s} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">{s}</span>
          ))}
        </div>
      </section>
    )}

    {data.achievements && data.achievements.length > 0 && (
      <section>
        <SectionTitle>Achievements</SectionTitle>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          {data.achievements.map((a, i) => <li key={i}>{a}</li>)}
        </ul>
      </section>
    )}
  </div>
);

const ClassicTemplate = ({ data }: { data: ResumeData }) => (
  <div className="font-serif text-slate-800 text-[12px] leading-relaxed p-12">
    <header className="text-center mb-8 pb-5 border-b-2 border-slate-900">
      <h1 className="text-[30px] font-bold tracking-wide text-slate-900 uppercase">{data.fullName}</h1>
      <p className="mt-1 text-[13px] text-slate-700 italic">{data.title}</p>
      <div className="mt-3 text-[11px] text-slate-600">
        {[data.email, data.phone, data.location, data.website].filter(Boolean).join('  •  ')}
      </div>
    </header>
    {data.summary && <section className="mb-6"><h2 className="font-bold uppercase text-[12px] tracking-wider mb-2">Summary</h2><p>{data.summary}</p></section>}
    {data.experience.length > 0 && (
      <section className="mb-6">
        <h2 className="font-bold uppercase text-[12px] tracking-wider mb-3">Experience</h2>
        <div className="space-y-4">
          {data.experience.map((e) => (
            <div key={e.id}>
              <div className="flex justify-between"><strong>{e.role}, {e.company}</strong><span className="italic">{e.start} – {e.end}</span></div>
              <p className="italic text-slate-600">{e.location}</p>
              <p className="mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      </section>
    )}
    {data.education.length > 0 && (
      <section className="mb-6">
        <h2 className="font-bold uppercase text-[12px] tracking-wider mb-3">Education</h2>
        {data.education.map((e) => (
          <div key={e.id} className="mb-2">
            <div className="flex justify-between"><strong>{e.degree}</strong><span className="italic">{e.start} – {e.end}</span></div>
            <p>{e.school}, {e.location}</p>
          </div>
        ))}
      </section>
    )}
    {data.skills.length > 0 && (
      <section>
        <h2 className="font-bold uppercase text-[12px] tracking-wider mb-2">Skills</h2>
        <p>{data.skills.join(' • ')}</p>
      </section>
    )}
  </div>
);

const MinimalTemplate = ({ data }: { data: ResumeData }) => (
  <div className="font-sans text-slate-800 text-[12px] leading-relaxed p-14">
    <header className="mb-10">
      <h1 className="text-[28px] font-light tracking-tight text-slate-900">{data.fullName}</h1>
      <p className="mt-1 text-[12px] text-slate-500 uppercase tracking-[0.2em]">{data.title}</p>
    </header>
    <div className="grid grid-cols-3 gap-8">
      <aside className="space-y-6">
        <div>
          <h2 className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">Contact</h2>
          <div className="space-y-1 text-[11px] text-slate-700">
            <p>{data.email}</p><p>{data.phone}</p><p>{data.location}</p><p>{data.website}</p>
          </div>
        </div>
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">Skills</h2>
            <div className="space-y-1 text-[11px] text-slate-700">{data.skills.map((s) => <p key={s}>{s}</p>)}</div>
          </div>
        )}
      </aside>
      <main className="col-span-2 space-y-6">
        {data.summary && <p className="text-slate-700">{data.summary}</p>}
        {data.experience.length > 0 && (
          <div>
            <h2 className="text-[10px] uppercase tracking-widest text-slate-400 mb-3">Experience</h2>
            <div className="space-y-4">
              {data.experience.map((e) => (
                <div key={e.id}>
                  <p className="text-[11px] text-slate-500">{e.start} – {e.end}</p>
                  <h3 className="font-medium text-slate-900">{e.role} · {e.company}</h3>
                  <p className="mt-1 text-slate-600">{e.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-[10px] uppercase tracking-widest text-slate-400 mb-3">Education</h2>
            {data.education.map((e) => (
              <div key={e.id} className="mb-2">
                <p className="text-[11px] text-slate-500">{e.start} – {e.end}</p>
                <h3 className="font-medium text-slate-900">{e.degree}</h3>
                <p className="text-slate-600">{e.school}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  </div>
);

const ExecutiveTemplate = ({ data }: { data: ResumeData }) => (
  <div className="font-sans text-slate-800 text-[12px] leading-relaxed">
    <header className="bg-slate-900 text-white p-10">
      <h1 className="text-[32px] font-bold tracking-tight">{data.fullName}</h1>
      <p className="mt-1 text-indigo-300 font-medium">{data.title}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-slate-300">
        <span>{data.email}</span><span>{data.phone}</span><span>{data.location}</span><span>{data.website}</span>
      </div>
    </header>
    <div className="p-10 space-y-6">
      {data.summary && <section><SectionTitle>Executive Summary</SectionTitle><p>{data.summary}</p></section>}
      {data.experience.length > 0 && (
        <section>
          <SectionTitle>Professional Experience</SectionTitle>
          <div className="space-y-4">
            {data.experience.map((e) => (
              <div key={e.id}>
                <div className="flex justify-between"><h3 className="font-semibold text-slate-900">{e.role} — {e.company}</h3><span className="text-[11px] text-slate-500">{e.start} – {e.end}</span></div>
                <p className="text-[11px] text-slate-500">{e.location}</p>
                <p className="mt-1 text-slate-700">{e.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {data.education.length > 0 && (
        <section>
          <SectionTitle>Education</SectionTitle>
          {data.education.map((e) => (
            <div key={e.id} className="flex justify-between"><div><strong>{e.degree}</strong><p className="text-slate-600">{e.school}</p></div><span className="text-[11px] text-slate-500">{e.start} – {e.end}</span></div>
          ))}
        </section>
      )}
      {data.skills.length > 0 && (
        <section>
          <SectionTitle>Core Competencies</SectionTitle>
          <div className="grid grid-cols-3 gap-1.5">
            {data.skills.map((s) => <span key={s} className="text-slate-700">• {s}</span>)}
          </div>
        </section>
      )}
    </div>
  </div>
);
