import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="border-t border-border/60 mt-24">
    <div className="container py-12 grid gap-8 md:grid-cols-4">
      <div>
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold">Resumely</span>
        </Link>
        <p className="mt-3 text-sm text-muted-foreground max-w-xs">
          The AI resume builder for people who care about how their work looks.
        </p>
      </div>
      {[
        { title: 'Product', links: [['Templates', '/templates'], ['Pricing', '/pricing'], ['Builder', '/builder']] },
        { title: 'Company', links: [['Contact', '/contact'], ['About', '/'], ['Careers', '/']] },
        { title: 'Legal', links: [['Privacy', '/'], ['Terms', '/'], ['Security', '/']] },
      ].map((col) => (
        <div key={col.title}>
          <h4 className="text-sm font-semibold mb-3">{col.title}</h4>
          <ul className="space-y-2">
            {col.links.map(([label, href]) => (
              <li key={label}>
                <Link to={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="container py-6 border-t border-border/60 text-xs text-muted-foreground flex justify-between">
      <span>© 2026 Resumely. All rights reserved.</span>
      <span>Made with care.</span>
    </div>
  </footer>
);
