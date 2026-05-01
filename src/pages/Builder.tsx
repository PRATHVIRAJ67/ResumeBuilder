import { Navbar } from '@/components/Navbar';
import { useResumeStore } from '@/store/useResumeStore';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { templates } from '@/components/resume/templates';
import { Plus, Trash2, Download, Save, Sparkles, Crown } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

const SectionCard = ({ title, action, children }: any) => (
  <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">{title}</h3>
      {action}
    </div>
    {children}
  </div>
);

const Builder = () => {
  const data = useResumeStore((s) => s.resumeData);
  const template = useResumeStore((s) => s.selectedTemplate);
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const updateData = useResumeStore((s) => s.updateData);
  const setSkills = useResumeStore((s) => s.setSkills);
  const addExperience = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);
  const addEducation = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);
  const saveCurrentAs = useResumeStore((s) => s.saveCurrentAs);

  const [skillInput, setSkillInput] = useState('');

  const addSkill = () => {
    const v = skillInput.trim();
    if (!v) return;
    if (data.skills.includes(v)) return;
    setSkills([...data.skills, v]);
    setSkillInput('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <div className="flex-1 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-0">
        {/* LEFT — Form */}
        <div className="border-r border-border max-h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin">
          <div className="max-w-2xl mx-auto p-6 lg:p-10 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Build your resume</h1>
                <p className="text-sm text-muted-foreground">Updates appear instantly on the right.</p>
              </div>
              <Button
                variant="hero"
                size="sm"
                onClick={() => { saveCurrentAs(`${data.fullName || 'Untitled'} — ${new Date().toLocaleDateString()}`); toast.success('Resume saved to dashboard'); }}
              >
                <Save className="h-4 w-4" /> Save
              </Button>
            </div>

            {/* Template picker */}
            <SectionCard title="Template">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`relative rounded-xl border p-3 text-left transition-all ${
                      template === t.id ? 'border-primary ring-2 ring-primary/20 bg-accent/40' : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <div className={`h-12 rounded-md bg-gradient-to-br ${t.accent} mb-2 opacity-90`} />
                    <p className="text-xs font-semibold flex items-center gap-1">
                      {t.name}
                      {t.premium && <Crown className="h-3 w-3 text-amber-500" />}
                    </p>
                  </button>
                ))}
              </div>
            </SectionCard>

            {/* Personal */}
            <SectionCard title="Personal info">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name"><Input value={data.fullName} onChange={(e) => updateData({ fullName: e.target.value })} /></Field>
                <Field label="Job title"><Input value={data.title} onChange={(e) => updateData({ title: e.target.value })} /></Field>
                <Field label="Email"><Input type="email" value={data.email} onChange={(e) => updateData({ email: e.target.value })} /></Field>
                <Field label="Phone"><Input value={data.phone} onChange={(e) => updateData({ phone: e.target.value })} /></Field>
                <Field label="Location"><Input value={data.location} onChange={(e) => updateData({ location: e.target.value })} /></Field>
                <Field label="Website"><Input value={data.website} onChange={(e) => updateData({ website: e.target.value })} /></Field>
              </div>
            </SectionCard>

            {/* Summary */}
            <SectionCard
              title="Summary"
              action={
                <Button variant="soft" size="sm" onClick={() => toast.success('AI rewrote your summary')}>
                  <Sparkles className="h-3.5 w-3.5" /> AI rewrite
                </Button>
              }
            >
              <Textarea rows={4} value={data.summary} onChange={(e) => updateData({ summary: e.target.value })} placeholder="A short professional summary..." />
            </SectionCard>

            {/* Experience */}
            <SectionCard
              title="Experience"
              action={<Button size="sm" variant="outline" onClick={addExperience}><Plus className="h-4 w-4" /> Add</Button>}
            >
              <div className="space-y-4">
                {data.experience.map((e) => (
                  <div key={e.id} className="rounded-xl border border-border p-4 space-y-3 bg-background/40">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Position</p>
                      <button onClick={() => removeExperience(e.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field label="Role"><Input value={e.role} onChange={(ev) => updateExperience(e.id, { role: ev.target.value })} /></Field>
                      <Field label="Company"><Input value={e.company} onChange={(ev) => updateExperience(e.id, { company: ev.target.value })} /></Field>
                      <Field label="Location"><Input value={e.location} onChange={(ev) => updateExperience(e.id, { location: ev.target.value })} /></Field>
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Start"><Input value={e.start} onChange={(ev) => updateExperience(e.id, { start: ev.target.value })} placeholder="2022" /></Field>
                        <Field label="End"><Input value={e.end} onChange={(ev) => updateExperience(e.id, { end: ev.target.value })} placeholder="Present" /></Field>
                      </div>
                    </div>
                    <Field label="Description"><Textarea rows={3} value={e.description} onChange={(ev) => updateExperience(e.id, { description: ev.target.value })} /></Field>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Education */}
            <SectionCard
              title="Education"
              action={<Button size="sm" variant="outline" onClick={addEducation}><Plus className="h-4 w-4" /> Add</Button>}
            >
              <div className="space-y-4">
                {data.education.map((e) => (
                  <div key={e.id} className="rounded-xl border border-border p-4 space-y-3 bg-background/40">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Degree</p>
                      <button onClick={() => removeEducation(e.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Field label="Degree"><Input value={e.degree} onChange={(ev) => updateEducation(e.id, { degree: ev.target.value })} /></Field>
                      <Field label="School"><Input value={e.school} onChange={(ev) => updateEducation(e.id, { school: ev.target.value })} /></Field>
                      <Field label="Location"><Input value={e.location} onChange={(ev) => updateEducation(e.id, { location: ev.target.value })} /></Field>
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Start"><Input value={e.start} onChange={(ev) => updateEducation(e.id, { start: ev.target.value })} /></Field>
                        <Field label="End"><Input value={e.end} onChange={(ev) => updateEducation(e.id, { end: ev.target.value })} /></Field>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Skills */}
            <SectionCard title="Skills">
              <div className="flex gap-2">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                  placeholder="Type a skill and press Enter"
                />
                <Button variant="outline" onClick={addSkill}><Plus className="h-4 w-4" /></Button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.skills.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSkills(data.skills.filter((x) => x !== s))}
                    className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium hover:bg-accent/70 transition-colors"
                  >
                    {s} ×
                  </button>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        {/* RIGHT — Preview */}
        <div className="bg-slate-100/70 max-h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin">
          <div className="sticky top-0 z-10 glass border-b border-border px-6 py-3 flex items-center justify-between">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Live preview</p>
            <Button size="sm" variant="hero" onClick={() => toast.success('PDF export started')}>
              <Download className="h-4 w-4" /> Download PDF
            </Button>
          </div>
          <div className="p-6 lg:p-10 flex justify-center">
            <div
              className="bg-white shadow-paper rounded-md overflow-hidden transition-all"
              style={{ width: '210mm', minHeight: '297mm', transform: 'scale(0.85)', transformOrigin: 'top center', marginBottom: '-12%' }}
            >
              <ResumePreview data={data} template={template} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
    {children}
  </div>
);

export default Builder;
