import type { AnalyzeContentOutput } from '@/ai/flows/fake-news-analyzer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { FileText, AlertCircle, CheckCircle2, Info } from 'lucide-react';

interface VeracityReportCardProps {
  report: AnalyzeContentOutput;
  topic: string;
}

// Helper function to determine visuals based on percentage
const getLikelihoodVisuals = (percentage: number): { primaryHsl: string, color: string, icon: React.ReactNode, label: string } => {
  if (percentage > 70) {
    return { primaryHsl: '0 84.2% 60.2%', color: 'hsl(var(--destructive))', icon: <AlertCircle className="w-5 h-5" style={{color: 'hsl(var(--destructive))'}} />, label: "High Likelihood" };
  }
  if (percentage < 30) {
    return { primaryHsl: '190 33% 41%', color: 'hsl(var(--primary))', icon: <CheckCircle2 className="w-5 h-5" style={{color: 'hsl(var(--primary))'}} />, label: "Low Likelihood" };
  }
  if (percentage >= 30 && percentage <= 70) {
     return { primaryHsl: '21 66% 51%', color: 'hsl(var(--accent))', icon: <Info className="w-5 h-5" style={{color: 'hsl(var(--accent))'}} />, label: "Moderate Likelihood" };
  }
  return { primaryHsl: '240 3.8% 46.1%', color: 'hsl(var(--muted-foreground))', icon: <FileText className="w-5 h-5" />, label: "Analysis Result" };
};


export default function VeracityReportCard({ report, topic }: VeracityReportCardProps) {
  const likelihoodVisuals = getLikelihoodVisuals(report.likelihoodOfFakeNews);

  return (
    <Card className="shadow-lg animate-in fade-in-50 duration-500 bg-card/60 backdrop-blur-sm border-white/10">
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
           <FileText className="w-6 h-6 text-primary" />
           <CardTitle className="text-2xl font-headline">Veracity Report</CardTitle>
        </div>
        <CardDescription>Analysis results for the topic: "{topic}"</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-3 text-lg font-semibold text-primary">Likelihood of Misinformation</h3>
          <div className="flex items-center gap-4">
             {likelihoodVisuals.icon}
            <div className="flex-grow">
               <Progress value={report.likelihoodOfFakeNews} className="h-3" style={{'--primary': likelihoodVisuals.primaryHsl} as React.CSSProperties} />
            </div>
            <span className="text-xl font-bold" style={{color: likelihoodVisuals.color}}>{report.likelihoodOfFakeNews}%</span>
          </div>
           <p className="mt-2 text-sm text-muted-foreground">{likelihoodVisuals.label}</p>
        </div>
        <div>
          <h3 className="mb-2 text-lg font-semibold text-primary">Veracity Assessment</h3>
          <div className="p-4 prose-sm rounded-md bg-muted/50 text-muted-foreground max-w-none">
            <p>{report.veracityAssessment}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
