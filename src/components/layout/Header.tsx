import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-full bg-gradient-to-br from-accent to-primary">
          <ShieldCheck className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          Defacto
        </h1>
      </div>
      <p className="text-lg text-muted-foreground">
        AI-powered insights to help you discern truth from fiction.
      </p>
    </header>
  );
}
