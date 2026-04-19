
'use client';

import { useState, useEffect } from 'react';
import { generateComparisonSummary } from '@/ai/flows/generate-comparison-summary';
import { type Device } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';

interface ComparisonSummaryProps {
  devices: Device[];
}

export function ComparisonSummary({ devices }: ComparisonSummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = async () => {
    if (devices.length < 2) return;
    setLoading(true);
    setError(null);
    try {
      const input = devices.map(d => ({
        name: d.name,
        specifications: d.specifications
      }));
      const result = await generateComparisonSummary(input);
      setSummary(result);
    } catch (err) {
      setError("Failed to generate AI summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (devices.length < 2) return null;

  return (
    <Card className="border-2 border-accent/20 bg-accent/5 overflow-hidden shadow-md">
      <CardHeader className="bg-accent/10 border-b border-accent/10 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center text-accent-foreground font-headline">
            <Sparkles className="w-5 h-5 mr-2 text-accent" />
            AI Comparison Insights
          </CardTitle>
          {summary && !loading && (
            <Button variant="ghost" size="sm" onClick={fetchSummary} className="h-8 px-2 text-xs">
              <RefreshCw className="w-3 h-3 mr-1" /> Re-analyze
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {!summary && !loading ? (
          <div className="flex flex-col items-center text-center py-4">
            <p className="text-sm text-muted-foreground mb-4">
              Get an expert breakdown of the differences between these {devices.length} devices.
            </p>
            <Button onClick={fetchSummary} className="bg-accent hover:bg-accent/80 text-accent-foreground">
              Generate Summary
            </Button>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-accent animate-spin mb-2" />
            <p className="text-sm font-medium animate-pulse text-muted-foreground">Analysing specifications...</p>
          </div>
        ) : error ? (
          <p className="text-sm text-destructive text-center py-4">{error}</p>
        ) : (
          <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-p:text-foreground/90 animate-in fade-in slide-in-from-top-2 duration-500">
            {summary?.split('\n').map((line, i) => (
              <p key={i} className={line.trim() === '' ? 'h-2' : ''}>{line}</p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
