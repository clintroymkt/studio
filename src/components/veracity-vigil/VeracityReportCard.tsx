import type { AnalyzeContentOutput } from '@/ai/flows/fake-news-analyzer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, AlertCircle, CheckCircle2, Info } from 'lucide-react';

interface VeracityReportCardProps {
  report: AnalyzeContentOutput;
  topic: string;
}

// Helper function to determine badge variant and icon based on likelihood string
const getLikelihoodVisuals = (likelihood: string): { variant: "default" | "secondary" | "destructive" | "outline", icon: React.ReactNode, colorClass: string } => {
  const lowerLikelihood = likelihood.toLowerCase();
  if (lowerLikelihood.includes("high") || lowerLikelihood.includes("likely") || lowerLikelihood.includes("strong")) {
    return { variant: "destructive", icon: <AlertCircle className="w-4 h-4 mr-1" />, colorClass: "text-destructive-foreground bg-destructive" };
  }
  if (lowerLikelihood.includes("low") || lowerLikelihood.includes("unlikely")) {
    return { variant: "default", icon: <CheckCircle2 className="w-4 h-4 mr-1" />, colorClass: "text-primary-foreground bg-primary" };
  }
  if (lowerLikelihood.includes("moderate") || lowerLikelihood.includes("medium") || lowerLikelihood.includes("possible")) {
    return { variant: "secondary", icon: <Info className="w-4 h-4 mr-1" />, colorClass: "text-accent-foreground bg-accent" };
  }
  return { variant: "outline", icon: <FileText className="w-4 h-4 mr-1" />, colorClass: "text-foreground border-border" };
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
          <h3 className="mb-2 text-lg font-semibold text-primary">Likelihood of Misinformation</h3>
          <Badge variant={likelihoodVisuals.variant} className={`px-3 py-1 text-sm ${likelihoodVisuals.colorClass} flex items-center w-fit`}>
            {likelihoodVisuals.icon}
            {report.likelihoodOfFakeNews}
          </Badge>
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
