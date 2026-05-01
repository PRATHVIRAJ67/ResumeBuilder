import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useResumeStore } from '@/store/useResumeStore';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, FileText, Edit, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';
import { templates } from '@/components/resume/templates';

const Dashboard = () => {
  const resumes = useResumeStore((s) => s.resumes);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const loadResume = useResumeStore((s) => s.loadResume);
  const resetData = useResumeStore((s) => s.resetData);
  const user = useResumeStore((s) => s.user);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-12 flex-1">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back, {user?.name}</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">Your resumes</h1>
          </div>
          <Button
            variant="hero"
            size="lg"
            onClick={() => { resetData(); navigate('/builder'); }}
          >
            <Plus className="h-5 w-5" /> Create new resume
          </Button>
        </div>

        {resumes.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border bg-card/50 p-16 text-center animate-fade-in">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-accent flex items-center justify-center text-primary mb-4">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-lg">No resumes yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">Create your first resume to get started.</p>
            <Link to="/builder" onClick={resetData}><Button variant="hero" className="mt-5">Create your first resume</Button></Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resumes.map((r, i) => {
              const t = templates.find((x) => x.id === r.template);
              return (
                <div key={r.id} className="group rounded-2xl border border-border bg-card p-5 hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="aspect-[3/4] rounded-xl bg-slate-50 border border-border overflow-hidden mb-4 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary-glow/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText className="h-10 w-10 text-primary/40" />
                    </div>
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-card/90 border border-border text-[10px] font-semibold">
                      {t?.name}
                    </span>
                  </div>
                  <h3 className="font-semibold truncate">{r.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Edited {new Date(r.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { loadResume(r.id); navigate('/builder'); }}>
                      <Edit className="h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => toast.success('Download started')}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => { deleteResume(r.id); toast.success('Resume deleted'); }}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};
export default Dashboard;
