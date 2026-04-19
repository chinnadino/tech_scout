
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { MOCK_DEVICES, type Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ComparisonSummary } from '@/components/ComparisonSummary';
import { ChevronLeft, Plus, X, ArrowRightLeft, Star, ExternalLink, Database } from 'lucide-react';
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
      <nav className="bg-card border-b py-6 px-8 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full h-12 w-12 border-2">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-black tracking-tighter flex items-center uppercase">
              <Database className="w-6 h-6 mr-4 text-primary stroke-[3px]" />
              Data Comparison Matrix
            </h1>
          </div>
          <Button asChild variant="outline" size="lg" className="hidden sm:flex font-black rounded-full border-2 text-xs uppercase tracking-widest">
            <Link href="/">Back to Catalog</Link>
          </Button>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-8 py-16 space-y-16">
        {devices.length < 2 ? (
          <div className="text-center py-32 bg-card rounded-[3rem] border-4 border-dashed border-muted-foreground/10 shadow-sm max-w-3xl mx-auto space-y-8">
            <div className="bg-muted/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
              <ArrowRightLeft className="w-10 h-10 text-muted-foreground/30" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tighter uppercase">Registry Comparison Required</h2>
              <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Select at least 2 entries from the catalog to initiate technical analysis.</p>
            </div>
            <Button asChild size="lg" className="rounded-full font-black px-12 h-16 uppercase tracking-widest text-xs">
              <Link href="/">Browse Registry</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* GenAI Summary Component */}
            <ComparisonSummary devices={devices} />

            {/* Comparison Data Matrix */}
            <div className="bg-card rounded-[3rem] border-2 border-border shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse table-fixed">
                  <thead>
                    <tr className="bg-muted/10">
                      <th className="p-10 text-left w-1/4 min-w-[300px] align-top border-r">
                        <div className="space-y-2">
                          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary leading-none">Matrix Category</span>
                          <h3 className="text-4xl font-black tracking-tighter text-foreground uppercase">SPECIFICATION</h3>
                        </div>
                      </th>
                      {devices.map(device => (
                        <th key={device.id} className="p-10 text-left min-w-[400px] align-top border-l first:border-l-0">
                          <div className="flex flex-col h-full space-y-6">
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">{device.brand}</span>
                              <button 
                                className="p-3 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors border-2 border-transparent hover:border-destructive/20"
                                onClick={() => {
                                  const newIds = ids.filter(id => id !== device.id).join(',');
                                  router.replace(`/compare?ids=${newIds}`);
                                }}
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </div>
                            <h4 className="text-3xl font-black leading-none tracking-tighter uppercase">{device.name}</h4>
                            <div className="space-y-5">
                              <div className="flex items-center gap-4">
                                <span className="text-3xl font-black text-primary">₹{device.price.toLocaleString('en-IN')}</span>
                                <div className="flex items-center text-[10px] font-black text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full uppercase">
                                  <Star className="w-3 h-3 fill-yellow-700 mr-1.5" />
                                  {device.rating} SCORE
                                </div>
                              </div>
                              <Button asChild variant="outline" className="w-full h-12 text-[10px] font-black uppercase tracking-widest border-2 rounded-2xl">
                                <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                                  Official Store <ExternalLink className="w-3 h-3 ml-2" />
                                </a>
                              </Button>
                            </div>
                          </div>
                        </th>
                      ))}
                      {devices.length < 3 && (
                        <th className="p-10 text-left min-w-[400px] align-top border-l bg-muted/5">
                          <div className="h-full flex flex-col items-center justify-center border-4 border-dashed border-muted-foreground/10 rounded-[2.5rem] min-h-[250px]">
                            <Button asChild variant="ghost" className="flex flex-col gap-4 h-auto py-16 hover:bg-primary/5 group rounded-[2.5rem] w-full">
                              <Link href="/">
                                <div className="bg-primary/10 p-5 rounded-full group-hover:bg-primary/20 transition-colors">
                                  <Plus className="w-10 h-10 text-primary" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">Add Entry</span>
                              </Link>
                            </Button>
                          </div>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {allSpecKeys.map((key) => (
                      <tr key={key} className="border-t hover:bg-muted/5 transition-colors group">
                        <td className="p-8 font-black text-muted-foreground text-[10px] uppercase tracking-[0.2em] border-r bg-muted/5 group-hover:text-primary transition-colors">
                          {key}
                        </td>
                        {devices.map(device => (
                          <td key={`${device.id}-${key}`} className="p-8 text-sm font-black border-l border-border first:border-l-0 text-foreground/80 uppercase">
                            {device.specifications[key] || <span className="text-muted-foreground/20 italic font-black uppercase text-[10px]">Data Unavailable</span>}
                          </td>
                        ))}
                        {devices.length < 3 && <td className="p-8 border-l bg-muted/5"></td>}
                      </tr>
                    ))}
                    <tr className="border-t bg-primary/5">
                      <td className="p-8 font-black text-primary text-[10px] uppercase tracking-[0.2em] border-r">Popularity Matrix</td>
                      {devices.map(device => (
                        <td key={`${device.id}-pop`} className="p-8">
                          <div className="flex items-center gap-5">
                            <div className="flex-1 bg-border/50 h-3 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] transition-all duration-1000" 
                                style={{ width: `${device.popularity}%` }}
                              />
                            </div>
                            <span className="text-xs font-black text-primary uppercase">{device.popularity}%</span>
                          </div>
                        </td>
                      ))}
                      {devices.length < 3 && <td className="p-8 border-l"></td>}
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
