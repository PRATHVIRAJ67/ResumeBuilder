import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { TemplateGrid } from '@/components/resume/TemplateGrid';

const Templates = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <section className="container py-16">
      <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Resume templates</h1>
        <p className="mt-3 text-muted-foreground">Hand-crafted, recruiter-tested, fully editable. Pick one to start.</p>
      </div>
      <TemplateGrid />
    </section>
    <Footer />
  </div>
);
export default Templates;
