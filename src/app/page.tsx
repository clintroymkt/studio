'use client';

import { useState } from 'react';
// AI Flows
import { scrapeWebAndSummarize, type ScrapeWebAndSummarizeOutput } from '@/ai/flows/automated-fact-miner';
import { analyzeContent, type AnalyzeContentOutput } from '@/ai/flows/fake-news-analyzer';
// UI Components
import Header from '@/components/layout/Header';
import SearchForm from '@/components/veracity-vigil/SearchForm';
import VeracityReportCard from '@/components/veracity-vigil/VeracityReportCard';
import SourceListCard from '@/components/veracity-vigil/SourceListCard';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, AlertTriangle as AlertTriangleIcon } from 'lucide-react'; // Renamed to avoid conflict
import { useToast } from '@/hooks/use-toast';

export default function VeracityVigilPage() {
  const [submittedTopic, setSubmittedTopic] = useState<string>(''); // Store the topic that was submitted
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<string>(''); 

  const [scrapingResult, setScrapingResult] = useState<ScrapeWebAndSummarizeOutput | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeContentOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAnalyzeTopic = async (topicToAnalyze: string) => {
    if (!topicToAnalyze.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter a topic to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setScrapingResult(null);
    setAnalysisResult(null);
    setSubmittedTopic(topicToAnalyze); 

    try {
      setCurrentStep('Gathering information from multiple sources...');
      const scrapedData = await scrapeWebAndSummarize({ topic: topicToAnalyze });
      
      if (!scrapedData || !scrapedData.summary || scrapedData.summary.trim() === '') {
         // If summary is empty but sources might exist, we can try to proceed or handle as error.
         // For now, consider empty summary as an issue for analysis.
        if (scrapedData && scrapedData.sources && scrapedData.sources.length > 0) {
          setScrapingResult(scrapedData); // Keep sources if available
          throw new Error("Failed to generate a summary from gathered information, so further analysis cannot proceed. Sources listed if available.");
        }
        throw new Error("Failed to gather information or the summary is empty. Unable to proceed with analysis.");
      }
      setScrapingResult(scrapedData);

      setCurrentStep('Analyzing content for veracity...');
      const analyzedData = await analyzeContent({ content: scrapedData.summary, topic: topicToAnalyze });
      if (!analyzedData) {
        throw new Error("Failed to analyze content after gathering information.");
      }
      setAnalysisResult(analyzedData);

      toast({
        title: "Analysis Complete",
        description: `Veracity check for "${topicToAnalyze}" is ready.`,
        duration: 5000,
      });

    } catch (err: any) {
      console.error("Analysis pipeline error:", err);
      const errorMessage = err.message || "An unexpected error occurred. Please try again.";
      setError(errorMessage);
      toast({
        title: "Analysis Failed",
        description: errorMessage,
        variant: "destructive",
        duration: 7000,
      });
    } finally {
      setIsLoading(false);
      setCurrentStep('');
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 pt-8 md:p-8 bg-gradient-to-br from-[#232033] to-[#16151E] text-foreground font-body">
      <Header />
      <main className="w-full max-w-3xl mt-8 space-y-6">
        <SearchForm onSubmit={handleAnalyzeTopic} isLoading={isLoading} />

        {isLoading && (
          <div className="flex flex-col items-center justify-center p-8 space-y-3 text-center bg-card/80 backdrop-blur-sm rounded-lg shadow-lg">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
            <p className="text-xl font-semibold text-primary">Processing Request</p>
            <p className="text-muted-foreground">{currentStep}</p>
          </div>
        )}

        {error && !isLoading && (
          <Alert variant="destructive" className="shadow-lg bg-card/80 backdrop-blur-sm">
            <AlertTriangleIcon className="w-5 h-5" />
            <AlertTitle className="text-lg">Error During Analysis</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {/* Display sources even if analysis failed but scraping succeeded */}
        {scrapingResult && scrapingResult.sources.length > 0 && !analysisResult && error && (
             <SourceListCard sources={scrapingResult.sources} />
        )}


        {analysisResult && scrapingResult && !isLoading && !error && (
          <>
            <VeracityReportCard report={analysisResult} topic={submittedTopic} />
            <SourceListCard sources={scrapingResult.sources} />
          </>
        )}
      </main>
      <footer className="py-10 mt-16 text-center text-foreground/60">
        <p>&copy; {new Date().getFullYear()} Defacto. Harnessing AI for clarity.</p>
      </footer>
    </div>
  );
}
