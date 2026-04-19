
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { MOCK_DEVICES, type Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ComparisonSummary } from '@/components/ComparisonSummary';
import { ChevronLeft, Plus, X, ArrowRightLeft, Star } from 'lucide-react';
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
      <nav className="bg-card border-b py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-bold flex items-center">
              <ArrowRightLeft className="w-4 h-4 mr-2 text-primary" />
              Device Comparison
            </h1>
          </div>
          <Button asChild variant="outline" size="sm" className="hidden sm:flex">
            <Link href="/">Add more devices</Link>
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">
        {devices.length < 2 ? (
          <div className="text-center py-20 bg-card rounded-2xl border shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Select at least 2 devices</h2>
            <p className="text-muted-foreground mb-6">Comparison works best with 2-3 devices side-by-side.</p>
            <Button asChild>
              <Link href="/">Go to Catalog</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* GenAI Summary Component */}
            <ComparisonSummary devices={devices} />

            {/* Comparison Grid */}
            <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-muted/30">
                    <th className="p-6 text-left w-1/4 min-w-[200px] align-top">
                      <div className="h-full flex flex-col justify-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Comparing</span>
                        <h3 className="text-2xl font-headline font-bold text-foreground">Specifications</h3>
                      </div>
                    </th>
                    {devices.map(device => (
                      <th key={device.id} className="p-6 text-left min-w-[250px] align-top border-l first:border-l-0">
                        <div className="space-y-4">
                          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white border shadow-sm mb-4">
                            <Image 
                              src={device.imageUrl} 
                              alt={device.name} 
                              fill 
                              className="object-contain p-4"
                              data-ai-hint={`${device.brand.toLowerCase()} photo`}
                            />
                            <button 
                              className="absolute top-2 right-2 p-1.5 bg-background/80 backdrop-blur hover:bg-destructive hover:text-white rounded-full transition-colors shadow-sm"
                              onClick={() => {
                                const newIds = ids.filter(id => id !== device.id).join(',');
                                router.replace(`/compare?ids=${newIds}`);
                              }}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{device.brand}</p>
                            <h4 className="text-lg font-bold leading-tight mb-1">{device.name}</h4>
                            <div className="flex items-center gap-3">
                              <span className="text-lg font-bold text-foreground">₹{device.price.toLocaleString('en-IN')}</span>
                              <div className="flex items-center text-xs text-yellow-600 font-bold bg-yellow-50 px-1.5 py-0.5 rounded">
                                <Star className="w-3 h-3 fill-yellow-600 mr-1" />
                                {device.rating}
                              </div>
                            </div>
                          </div>
                        </div>
                      </th>
                    ))}
                    {devices.length < 3 && (
                      <th className="p-6 text-left min-w-[250px] align-top border-l bg-muted/10">
                        <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/20 rounded-xl min-h-[200px]">
                          <Button asChild variant="ghost" className="flex flex-col gap-2 h-auto py-8">
                            <Link href="/">
                              <Plus className="w-8 h-8 text-muted-foreground/30" />
                              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Add Device</span>
                            </Link>
                          </Button>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {allSpecKeys.map((key) => (
                    <tr key={key} className="border-t hover:bg-muted/10 transition-colors">
                      <td className="p-6 font-semibold text-muted-foreground text-sm border-r bg-muted/5">{key}</td>
                      {devices.map(device => (
                        <td key={`${device.id}-${key}`} className="p-6 text-sm font-medium border-l border-border first:border-l-0">
                          {device.specifications[key] || <span className="text-muted-foreground italic text-xs">Not specified</span>}
                        </td>
                      ))}
                      {devices.length < 3 && <td className="p-6 border-l bg-muted/5"></td>}
                    </tr>
                  ))}
                  <tr className="border-t bg-muted/5">
                    <td className="p-6 font-semibold text-muted-foreground text-sm border-r">Popularity Score</td>
                    {devices.map(device => (
                      <td key={`${device.id}-pop`} className="p-6">
                        <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${device.popularity}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground mt-1 block uppercase">{device.popularity}%</span>
                      </td>
                    ))}
                    {devices.length < 3 && <td className="p-6 border-l"></td>}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
