'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { MOCK_DEVICES, type Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ComparisonSummary } from '@/components/ComparisonSummary';
import { ChevronLeft, Plus, X, ArrowRightLeft, Star, ExternalLink, Database, Search } from 'lucide-react';
import Link from 'next/link';

export default function ComparisonPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const ids = searchParams.get('ids')?.split(',') || [];
  
  const devices = ids
    .map(id => MOCK_DEVICES.find(d => d.id === id))
    .filter((d): d is Device => !!d);

  // Group all unique specification keys from all compared devices
  const allSpecKeys = Array.from(
    new Set(devices.flatMap(d => Object.keys(d.specifications)))
  ).sort();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Matrix Navigation */}
      <nav className="bg-card/95 backdrop-blur-md border-b-4 border-primary/10 py-6 px-8 sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Button variant="outline" size="icon" onClick={() => router.push('/')} className="rounded-full h-12 w-12 border-2 group hover:border-primary transition-colors">
              <ChevronLeft className="w-6 h-6 group-hover:text-primary" />
            </Button>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-2xl">
                <Database className="w-6 h-6 text-primary stroke-[3px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary leading-none">Intelligence Engine</span>
                <h1 className="text-3xl font-black tracking-tighter uppercase">Comparison Matrix</h1>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Entries Active</span>
              <span className="text-lg font-black text-primary">{devices.length} / 3</span>
            </div>
            <Button asChild variant="outline" size="lg" className="font-black rounded-full border-2 text-[10px] uppercase tracking-widest px-8">
              <Link href="/">Browse Catalog</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1800px] mx-auto px-8 py-16 space-y-20">
        {devices.length < 2 ? (
          <div className="text-center py-40 bg-card rounded-[4rem] border-4 border-dashed border-muted-foreground/10 shadow-sm max-w-4xl mx-auto space-y-10">
            <div className="bg-muted/10 w-32 h-32 rounded-full flex items-center justify-center mx-auto border-2 border-border">
              <ArrowRightLeft className="w-12 h-12 text-muted-foreground/30" />
            </div>
            <div className="space-y-4">
              <h2 className="text-5xl font-black tracking-tighter uppercase">Data Stream Interrupted</h2>
              <p className="text-muted-foreground font-bold uppercase tracking-[0.3em] text-sm">Synchronize at least 2 database entries for side-by-side analysis.</p>
            </div>
            <Button asChild size="lg" className="rounded-full font-black px-16 h-20 uppercase tracking-[0.2em] text-[10px] shadow-2xl">
              <Link href="/">Open Catalog</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* AI Analytical Insights */}
            <ComparisonSummary devices={devices} />

            {/* Precision Comparison Grid */}
            <div className="bg-card rounded-[3.5rem] border-4 border-border shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse table-fixed">
                  <thead>
                    <tr className="bg-muted/5">
                      <th className="p-12 text-left w-1/4 min-w-[320px] align-top border-r-2 border-border">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-primary">
                            <Search className="w-4 h-4 stroke-[3px]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Matrix Category</span>
                          </div>
                          <h3 className="text-4xl font-black tracking-tighter text-foreground uppercase leading-none">SPECIFICATION<br/>REGISTRY</h3>
                        </div>
                      </th>
                      {devices.map(device => (
                        <th key={device.id} className="p-12 text-left min-w-[400px] align-top border-l-2 border-border group relative">
                          <div className="flex flex-col h-full space-y-8">
                            <div className="flex justify-between items-start">
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{device.brand}</span>
                                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">ID: {device.id.slice(0, 8)}</span>
                              </div>
                              <button 
                                className="p-3 bg-muted/20 hover:bg-destructive hover:text-white rounded-full transition-all border-2 border-transparent hover:scale-110"
                                onClick={() => {
                                  const newIds = ids.filter(id => id !== device.id).join(',');
                                  router.replace(`/compare?ids=${newIds}`);
                                }}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <h4 className="text-4xl font-black leading-[0.9] tracking-tighter uppercase group-hover:text-primary transition-colors">{device.name}</h4>
                            
                            <div className="space-y-6 pt-4 border-t-2 border-muted/30">
                              <div className="flex items-center justify-between">
                                <span className="text-4xl font-black tracking-tighter">₹{device.price.toLocaleString('en-IN')}</span>
                                <div className="flex items-center text-[10px] font-black text-yellow-700 bg-yellow-100 border border-yellow-200 px-3 py-1.5 rounded-lg uppercase">
                                  <Star className="w-3.5 h-3.5 fill-yellow-700 mr-2" />
                                  {device.rating} SCR
                                </div>
                              </div>
                              <Button asChild variant="outline" className="w-full h-14 text-[10px] font-black uppercase tracking-widest border-2 rounded-2xl hover:bg-primary hover:text-white hover:border-primary transition-all">
                                <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                                  Full Portal <ExternalLink className="w-3.5 h-3.5 ml-2" />
                                </a>
                              </Button>
                            </div>
                          </div>
                        </th>
                      ))}
                      {devices.length < 3 && (
                        <th className="p-12 text-left min-w-[400px] align-top border-l-2 border-border bg-muted/2">
                          <div className="h-full flex flex-col items-center justify-center border-4 border-dashed border-muted-foreground/10 rounded-[3rem] min-h-[350px] group hover:border-primary/20 transition-colors">
                            <Button asChild variant="ghost" className="flex flex-col gap-6 h-auto py-20 hover:bg-primary/5 group/btn rounded-[3rem] w-full transition-all">
                              <Link href="/">
                                <div className="bg-primary/5 p-8 rounded-3xl group-hover/btn:bg-primary/10 group-hover/btn:scale-110 transition-all duration-300">
                                  <Plus className="w-12 h-12 text-primary stroke-[3px]" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground group-hover/btn:text-primary transition-colors">Inject Entry</span>
                              </Link>
                            </Button>
                          </div>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {allSpecKeys.map((key) => (
                      <tr key={key} className="border-t-2 border-border hover:bg-muted/5 transition-colors group">
                        <td className="p-10 font-black text-muted-foreground text-[10px] uppercase tracking-[0.3em] border-r-2 border-border bg-muted/2 group-hover:text-primary transition-colors">
                          {key}
                        </td>
                        {devices.map(device => (
                          <td key={`${device.id}-${key}`} className="p-10 text-sm font-black border-l-2 border-border first:border-l-0 text-foreground/80 uppercase leading-relaxed">
                            {device.specifications[key] || (
                              <div className="flex items-center gap-2 opacity-20 italic">
                                <span className="w-4 h-0.5 bg-muted-foreground" />
                                <span className="text-[9px] font-black">N/A</span>
                              </div>
                            )}
                          </td>
                        ))}
                        {devices.length < 3 && <td className="p-10 border-l-2 border-border bg-muted/2"></td>}
                      </tr>
                    ))}
                    <tr className="border-t-4 border-primary/20 bg-primary/2">
                      <td className="p-10 font-black text-primary text-[10px] uppercase tracking-[0.4em] border-r-2 border-border">Market Popularity</td>
                      {devices.map(device => (
                        <td key={`${device.id}-pop`} className="p-10">
                          <div className="flex items-center gap-6">
                            <div className="flex-1 bg-border/50 h-3 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary shadow-[0_0_20px_rgba(var(--primary),0.4)] transition-all duration-1000" 
                                style={{ width: `${device.popularity}%` }}
                              />
                            </div>
                            <span className="text-sm font-black text-primary uppercase tabular-nums">{device.popularity}%</span>
                          </div>
                        </td>
                      ))}
                      {devices.length < 3 && <td className="p-10 border-l-2 border-border bg-primary/2"></td>}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
