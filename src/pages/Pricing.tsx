import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PricingCard } from './Home';

const Pricing = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <section className="container py-16">
      <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Pricing that scales with you</h1>
        <p className="mt-3 text-muted-foreground">Try every feature for free. Upgrade any time. Cancel any time.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
        <PricingCard name="Free" price="$0" features={['2 free templates', 'Live preview', 'PDF export', '1 saved resume']} cta="Get started" href="/signup" />
        <PricingCard highlight name="Premium" price="$9" period="/mo" features={['All premium templates', 'AI bullet rewriting', 'Unlimited resumes', 'Priority support', 'Custom colors & fonts']} cta="Upgrade" href="/signup" />
      </div>
    </section>
    <Footer />
  </div>
);
export default Pricing;
