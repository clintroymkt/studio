import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link as LinkIcon, BookOpen } from 'lucide-react';

interface SourceListCardProps {
  sources: string[];
}

export default function SourceListCard({ sources }: SourceListCardProps) {
  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  return (
    <Card className="shadow-lg animate-in fade-in-50 duration-700 bg-card/60 backdrop-blur-sm border-white/10">
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="w-6 h-6 text-primary" />
          <CardTitle className="text-2xl font-headline">Information Sources</CardTitle>
        </div>
        <CardDescription>
          The following sources were consulted during the analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sources && sources.length > 0 ? (
          <ul className="space-y-3">
            {sources.map((source, index) => (
              <li key={index} className="flex items-start">
                <LinkIcon className="flex-shrink-0 w-5 h-5 mt-1 mr-2 text-accent" />
                {isValidUrl(source) ? (
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-primary hover:underline hover:text-accent transition-colors duration-200"
                    aria-label={`Source ${index + 1}: ${source}`}
                  >
                    {source}
                  </a>
                ) : (
                  <span className="break-all text-muted-foreground" aria-label={`Source ${index + 1}: ${source}`}>
                    {source} (Not a valid URL)
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No specific sources were identified or provided by the AI.</p>
        )}
      </CardContent>
    </Card>
  );
}
