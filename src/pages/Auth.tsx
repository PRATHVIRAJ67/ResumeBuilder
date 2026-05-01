import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/useResumeStore';
import { toast } from 'sonner';

const AuthShell = ({ title, subtitle, children, footer }: any) => (
  <div className="min-h-screen relative flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
    <div className="relative w-full max-w-md">
      <Link to="/" className="flex items-center justify-center gap-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-gradient-primary shadow-glow flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-lg">Resumely</span>
      </Link>
      <div className="rounded-2xl border border-border bg-card p-8 shadow-card animate-scale-in">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
    </div>
  </div>
);

export const Login = () => {
  const navigate = useNavigate();
  const setUser = useResumeStore((s) => s.setUser);
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue building your resume."
      footer={<>Don't have an account? <Link to="/signup" className="text-primary font-medium hover:underline">Sign up</Link></>}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setUser({ id: '1', email, name: email.split('@')[0] || 'User' });
          toast.success('Welcome back!');
          navigate('/dashboard');
        }}
        className="space-y-4"
      >
        <div className="space-y-2"><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" required value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" /></div>
        <Button type="submit" variant="hero" size="lg" className="w-full">Log in</Button>
      </form>
    </AuthShell>
  );
};

export const Signup = () => {
  const navigate = useNavigate();
  const setUser = useResumeStore((s) => s.setUser);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building stunning resumes in seconds."
      footer={<>Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link></>}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setUser({ id: '1', email, name: name || email.split('@')[0] });
          toast.success('Account created. Welcome!');
          navigate('/dashboard');
        }}
        className="space-y-4"
      >
        <div className="space-y-2"><Label>Full name</Label><Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" /></div>
        <div className="space-y-2"><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" required value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="At least 8 characters" /></div>
        <Button type="submit" variant="hero" size="lg" className="w-full">Create account</Button>
      </form>
    </AuthShell>
  );
};
