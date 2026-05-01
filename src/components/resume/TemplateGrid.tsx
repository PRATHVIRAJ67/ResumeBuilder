import { Link } from 'react-router-dom';
import { templates } from './templates';
import { ResumePreview } from './ResumePreview';
import { emptyResume, useResumeStore, TemplateId } from '@/store/useResumeStore';
import { Crown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const TemplateGrid = ({ limit }: { limit?: number }) => {
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const list = limit ? templates.slice(0, limit) : templates;

  const handleUse = (id: TemplateId) => {
    setTemplate(id);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((t, i) => (
        <div
          key={t.id}
          className="group relative rounded-2xl border border-border bg-card overflow-hidden hover-lift animate-fade-in-up"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          {/* Badge */}
          <div className="absolute top-3 right-3 z-10">
            {t.premium ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-premium text-primary-foreground shadow-soft">
                <Crown className="h-3 w-3" /> Premium
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-secondary text-secondary-foreground">
                Free
              </span>
            )}
          </div>

          {/* Preview thumbnail */}
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-50 border-b border-border">
            <div
              className="absolute inset-0 origin-top-left"
              style={{ transform: 'scale(0.42)', width: '238%', height: '238%' }}
            >
              <ResumePreview data={emptyResume} template={t.id} />
            </div>
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-5">
              <Link to="/builder" onClick={() => handleUse(t.id)}>
                <Button variant="hero" size="sm" className="shadow-elegant">
                  Use template <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="p-5">
            <h3 className="font-semibold text-foreground">{t.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{t.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
