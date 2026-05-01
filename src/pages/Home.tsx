import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Sparkles, Wand2, Zap, FileText, Shield, Download, ArrowRight, Check } from 'lucide-react';
import { TemplateGrid } from '@/components/resume/TemplateGrid';
import { emptyResume } from '@/store/useResumeStore';
import { ResumePreview } from '@/components/resume/ResumePreview';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="container relative pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-medium text-muted-foreground shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                AI-powered resume builder
              </div>
              <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                Resumes that{' '}
                <span className="text-gradient">land interviews.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
                Build a beautiful, recruiter-ready resume in minutes. Live preview, premium templates, and AI suggestions — all in one place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/signup">
                  <Button variant="hero" size="xl">
                    Start building free <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/templates">
                  <Button variant="outline" size="xl">Browse templates</Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> No credit card</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> Export to PDF</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> ATS-friendly</span>
              </div>
            </div>

            {/* Right side preview card */}
            <div className="relative animate-fade-in-up [animation-delay:200ms]">
              <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
              <div className="relative rounded-2xl bg-white shadow-paper border border-border overflow-hidden aspect-[3/4] max-w-md mx-auto">
                <div className="origin-top-left" style={{ transform: 'scale(0.55)', width: '182%', height: '182%' }}>
                  <ResumePreview data={emptyResume} template="modern" />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-3 rounded-xl bg-card border border-border shadow-card flex items-center gap-2 animate-float">
                <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                  <Check className="h-4 w-4 text-success" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold">Saved automatically</p>
                  <p className="text-muted-foreground">Just now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="container py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Pick a template you love</h2>
          <p className="mt-3 text-muted-foreground">Recruiter-tested designs. Fully customizable. Always free to try.</p>
        </div>
        <TemplateGrid />
        <div className="mt-10 text-center">
          <Link to="/templates"><Button variant="outline">View all templates <ArrowRight className="h-4 w-4" /></Button></Link>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20 border-t border-border/60">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything you need. Nothing you don't.</h2>
          <p className="mt-3 text-muted-foreground">Designed for speed, built for results.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Wand2, title: 'AI suggestions', desc: 'Smart bullet rewrites & summaries tuned to your role.' },
            { icon: Zap, title: 'Live preview', desc: 'See every change instantly. No surprises.' },
            { icon: FileText, title: 'Premium templates', desc: 'Designer-crafted, ATS-friendly layouts.' },
            { icon: Shield, title: 'Privacy-first', desc: 'Your data stays yours. Always.' },
          ].map((f, i) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6 hover-lift animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="h-11 w-11 rounded-xl bg-accent flex items-center justify-center text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="container py-20 border-t border-border/60">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Simple, honest pricing</h2>
          <p className="mt-3 text-muted-foreground">Start free. Upgrade only when you need more.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
          <PricingCard
            name="Free"
            price="$0"
            features={['2 free templates', 'Live preview', 'PDF export', '1 saved resume']}
            cta="Get started"
            href="/signup"
          />
          <PricingCard
            highlight
            name="Premium"
            price="$9"
            period="/mo"
            features={['All premium templates', 'AI bullet rewriting', 'Unlimited resumes', 'Priority support']}
            cta="Upgrade"
            href="/pricing"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export const PricingCard = ({
  name, price, period, features, cta, href, highlight,
}: { name: string; price: string; period?: string; features: string[]; cta: string; href: string; highlight?: boolean }) => (
  <div
    className={`relative rounded-2xl p-8 border bg-card transition-all duration-300 ${
      highlight
        ? 'border-primary/40 shadow-glow scale-[1.02]'
        : 'border-border hover:shadow-card'
    }`}
  >
    {highlight && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-primary text-primary-foreground shadow-soft">
        Most popular
      </div>
    )}
    <h3 className="text-lg font-semibold">{name}</h3>
    <div className="mt-3 flex items-baseline gap-1">
      <span className="text-5xl font-bold tracking-tight">{price}</span>
      {period && <span className="text-muted-foreground">{period}</span>}
    </div>
    <ul className="mt-6 space-y-3">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-sm">
          <div className={`h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${highlight ? 'bg-primary/15' : 'bg-success/10'}`}>
            <Check className={`h-3 w-3 ${highlight ? 'text-primary' : 'text-success'}`} />
          </div>
          {f}
        </li>
      ))}
    </ul>
    <Link to={href} className="block mt-8">
      <Button variant={highlight ? 'hero' : 'outline'} className="w-full" size="lg">{cta}</Button>
    </Link>
  </div>
);

export default Home;
