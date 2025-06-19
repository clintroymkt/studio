import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex items-center gap-3 mb-2">
        <ShieldCheck className="w-12 h-12 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline text-primary">
          Veracity Vigil
        </h1>
      </div>
      <p className="text-lg text-muted-foreground">
        AI-powered insights to help you discern truth from fiction.
      </p>
    </header>
  );
}
