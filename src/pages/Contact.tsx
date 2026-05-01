import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useState } from 'react';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="container py-16 max-w-2xl">
        <div className="text-center mb-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Get in touch</h1>
          <p className="mt-3 text-muted-foreground">We usually reply within a few hours.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setLoading(true);
            setTimeout(() => { setLoading(false); toast.success('Message sent! We will get back to you soon.'); }, 800);
          }}
          className="rounded-2xl border border-border bg-card p-8 shadow-soft space-y-5 animate-fade-in-up"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2"><Label>Name</Label><Input required placeholder="Jane Doe" /></div>
            <div className="space-y-2"><Label>Email</Label><Input required type="email" placeholder="jane@company.com" /></div>
          </div>
          <div className="space-y-2"><Label>Subject</Label><Input required placeholder="How can we help?" /></div>
          <div className="space-y-2"><Label>Message</Label><Textarea required rows={5} placeholder="Tell us a bit more..." /></div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Sending...' : 'Send message'}
          </Button>
        </form>
      </section>
      <Footer />
    </div>
  );
};
export default Contact;
