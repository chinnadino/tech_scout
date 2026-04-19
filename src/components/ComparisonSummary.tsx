'use client';

import { useState } from 'react';
import { generateComparisonSummary, type GenerateComparisonSummaryOutput } from '@/ai/flows/generate-comparison-summary';
import { type Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, RefreshCw, Zap, AlertTriangle, Target, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ComparisonSummaryProps {
  devices: Device[];
}

export function ComparisonSummary({ devices }: ComparisonSummaryProps) {
  const [data, setData] = useState<GenerateComparisonSummaryOutput | null>(null);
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
      setData(result);
    } catch (err) {
      setError("Analysis failed. Data stream corrupted.");
    } finally {
      setLoading(false);
    }
  };

  if (devices.length < 2) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tighter">AI Technical Audit</h3>
        </div>
        {data && !loading && (
          <Button variant="outline" size="sm" onClick={fetchSummary} className="h-9 rounded-full font-black text-[10px] uppercase tracking-widest border-2">
            <RefreshCw className="w-3 h-3 mr-2" /> Re-Scan Matrix
          </Button>
        )}
      </div>

      {!data && !loading ? (
        <div className="bg-card rounded-[2.5rem] border-4 border-dashed border-primary/10 p-12 text-center space-y-6">
          <div className="max-w-md mx-auto space-y-4">
            <h4 className="text-2xl font-black uppercase tracking-tighter">Synthesize Analysis</h4>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest leading-relaxed">
              Execute cross-reference algorithm to identify engineering bottlenecks and performance advantages between these entries.
            </p>
          </div>
          <Button onClick={fetchSummary} size="lg" className="rounded-full font-black px-12 h-14 uppercase tracking-widest text-[11px] shadow-xl shadow-primary/20">
            Initialize AI Audit
          </Button>
        </div>
      ) : loading ? (
        <div className="bg-card rounded-[2.5rem] border-4 border-primary/5 p-20 flex flex-col items-center justify-center space-y-6">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-primary animate-spin stroke-[3px]" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm font-black uppercase tracking-[0.4em] animate-pulse">Scanning Registries</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Applying Logic-Less Grounding Protocol...</p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-destructive/5 rounded-2xl border-2 border-destructive/20 p-6 text-center">
          <p className="text-xs font-black text-destructive uppercase tracking-widest">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Verdict */}
          <div className="lg:col-span-12 bg-primary text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Zap className="w-32 h-32" />
            </div>
            <div className="relative z-10 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-70">The Bottom Line</span>
              <h4 className="text-3xl font-black tracking-tighter uppercase leading-none">{data.verdict}</h4>
            </div>
          </div>

          {/* Differentiators */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.differentiators.map((item, i) => (
              <div key={i} className="bg-card border-2 border-border p-6 rounded-[2rem] space-y-6 hover:border-primary/30 transition-colors">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="font-black text-[9px] uppercase tracking-widest py-1 px-3 border-2">
                    {item.name}
                  </Badge>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="bg-green-100 p-2 rounded-lg h-fit mt-1">
                      <Zap className="w-3.5 h-3.5 text-green-700" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-black uppercase text-green-700 tracking-widest">Killer Feature</span>
                      <p className="text-sm font-bold uppercase leading-tight">{item.killerFeature}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-dashed">
                    <div className="bg-amber-100 p-2 rounded-lg h-fit mt-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-black uppercase text-amber-700 tracking-widest">Technical Bottleneck</span>
                      <p className="text-sm font-bold uppercase leading-tight">{item.bottleneck}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendation */}
          <div className="lg:col-span-4 bg-muted/30 border-2 border-border p-8 rounded-[2rem] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest">Use-Case Mapping</span>
              </div>
              <p className="text-sm font-bold uppercase tracking-tight leading-relaxed">
                {data.recommendation}
              </p>
            </div>
            <div className="pt-6">
              <div className="flex items-center text-[9px] font-black text-primary uppercase tracking-[0.2em]">
                Verified Analysis Registry <ChevronRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
