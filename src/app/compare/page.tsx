
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { MOCK_DEVICES, type Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ComparisonSummary } from '@/components/ComparisonSummary';
import { ChevronLeft, Plus, X, ArrowRightLeft, Star, ExternalLink } from 'lucide-react';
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
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <nav className="bg-card border-b py-5 px-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-black tracking-tighter flex items-center uppercase">
              <ArrowRightLeft className="w-5 h-5 mr-3 text-primary stroke-[3px]" />
              Technical Comparison
            </h1>
          </div>
          <Button asChild variant="outline" size="sm" className="hidden sm:flex font-bold rounded-full border-2">
            <Link href="/">Browse More</Link>
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {devices.length < 2 ? (
          <div className="text-center py-24 bg-card rounded-[2.5rem] border-2 border-dashed border-muted-foreground/20 shadow-sm max-w-2xl mx-auto">
            <h2 className="text-3xl font-black mb-4 tracking-tight uppercase">Select 2+ Devices</h2>
            <p className="text-muted-foreground font-medium mb-8">Compare deep technical specifications side-by-side.</p>
            <Button asChild size="lg" className="rounded-full font-bold px-8">
              <Link href="/">Back to Catalog</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* GenAI Summary Component */}
            <ComparisonSummary devices={devices} />

            {/* Comparison Data Matrix */}
            <div className="bg-card rounded-[2rem] border-2 shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-muted/20">
                      <th className="p-8 text-left w-1/4 min-w-[220px] align-top border-r">
                        <div className="space-y-1">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary leading-none">Matrix</span>
                          <h3 className="text-3xl font-black tracking-tighter text-foreground uppercase">Specs</h3>
                        </div>
                      </th>
                      {devices.map(device => (
                        <th key={device.id} className="p-8 text-left min-w-[280px] align-top border-l first:border-l-0">
                          <div className="flex flex-col h-full space-y-4">
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{device.brand}</span>
                              <button 
                                className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
                                onClick={() => {
                                  const newIds = ids.filter(id => id !== device.id).join(',');
                                  router.replace(`/compare?ids=${newIds}`);
                                }}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <h4 className="text-2xl font-black leading-[1.1] tracking-tight mb-2 uppercase">{device.name}</h4>
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl font-black text-primary">₹{device.price.toLocaleString('en-IN')}</span>
                                <div className="flex items-center text-[10px] font-black text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded uppercase">
                                  <Star className="w-3 h-3 fill-yellow-700 mr-1" />
                                  {device.rating}
                                </div>
                              </div>
                              <Button asChild variant="outline" size="sm" className="w-full h-8 text-[10px] font-bold uppercase tracking-widest border-2">
                                <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                                  View Store <ExternalLink className="w-3 h-3 ml-2" />
                                </a>
                              </Button>
                            </div>
                          </div>
                        </th>
                      ))}
                      {devices.length < 3 && (
                        <th className="p-8 text-left min-w-[280px] align-top border-l bg-muted/5">
                          <div className="h-full flex flex-col items-center justify-center border-4 border-dashed border-muted-foreground/10 rounded-3xl min-h-[180px]">
                            <Button asChild variant="ghost" className="flex flex-col gap-3 h-auto py-10 hover:bg-primary/5 group">
                              <Link href="/">
                                <Plus className="w-10 h-10 text-muted-foreground/20 group-hover:text-primary transition-colors" />
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Add Device</span>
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
                        <td className="p-6 font-bold text-muted-foreground text-xs uppercase tracking-widest border-r bg-muted/5 group-hover:text-primary transition-colors">
                          {key}
                        </td>
                        {devices.map(device => (
                          <td key={`${device.id}-${key}`} className="p-6 text-sm font-black border-l border-border first:border-l-0 text-foreground/90">
                            {device.specifications[key] || <span className="text-muted-foreground/40 italic font-medium uppercase text-[10px]">Unlisted</span>}
                          </td>
                        ))}
                        {devices.length < 3 && <td className="p-6 border-l bg-muted/5"></td>}
                      </tr>
                    ))}
                    <tr className="border-t bg-primary/5">
                      <td className="p-6 font-bold text-primary text-xs uppercase tracking-widest border-r">Popularity Index</td>
                      {devices.map(device => (
                        <td key={`${device.id}-pop`} className="p-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-border h-2.5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary shadow-[0_0_8px_rgba(0,0,0,0.1)]" 
                                style={{ width: `${device.popularity}%` }}
                              />
                            </div>
                            <span className="text-xs font-black text-primary uppercase">{device.popularity}%</span>
                          </div>
                        </td>
                      ))}
                      {devices.length < 3 && <td className="p-6 border-l"></td>}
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
