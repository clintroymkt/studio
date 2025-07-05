'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, Loader2, ShieldCheck } from 'lucide-react';

interface SearchFormProps {
  onSubmit: (topic: string) => Promise<void>;
  isLoading: boolean;
}

export default function SearchForm({ onSubmit, isLoading }: SearchFormProps) {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(topic);
  };

  return (
    <Card className="shadow-lg bg-card/60 backdrop-blur-sm border-white/10">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-foreground">Analyze a Topic</CardTitle>
        <CardDescription>
          Enter a topic, keyword, or news headline to begin the veracity analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="topic-input" className="sr-only">
              Topic or Keyword
            </Label>
            <div className="relative">
              <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                id="topic-input"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., 'recent political event' or paste a headline"
                className="pl-10 text-base bg-foreground/10 border-none focus-visible:ring-primary text-foreground placeholder:text-muted-foreground"
                disabled={isLoading}
                aria-label="Topic or Keyword for analysis"
              />
            </div>
          </div>
          <Button type="submit" className="w-full text-base bg-gradient-to-r from-accent to-primary text-primary-foreground hover:opacity-90 transition-opacity" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5 mr-2" />
                Fact Check!
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
