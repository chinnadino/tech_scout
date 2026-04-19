
'use client';

import { useParams, useRouter } from 'next/navigation';
import { MOCK_DEVICES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  Star, 
  ExternalLink, 
  Share2, 
  ShieldCheck, 
  Truck,
  Cpu,
  Zap,
  Layout,
  HardDrive,
  Info
} from 'lucide-react';
import Link from 'next/link';

export default function DeviceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const device = MOCK_DEVICES.find(d => d.id === id);

  if (!device) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Device not found</h1>
        <Button asChild>
          <Link href="/">Back to Catalog</Link>
        </Button>
      </div>
    );
  }

  // Group specs for quick highlights
  const getHighlight = (key: string) => device.specifications[key] || device.specifications[Object.keys(device.specifications).find(k => k.toLowerCase().includes(key.toLowerCase())) || ''] || 'N/A';

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground leading-none">{device.brand}</span>
              <h1 className="text-lg font-black tracking-tight uppercase">{device.name}</h1>
            </div>
          </div>
          <Button size="sm" variant="outline" className="hidden sm:flex rounded-full border-2 font-bold">
            <Share2 className="w-4 h-4 mr-2" /> Export JSON
          </Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          <div className="lg:col-span-2 space-y-12">
            {/* Main Header */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary px-3 py-1 text-[10px] uppercase font-black tracking-widest">{device.category}</Badge>
                <div className="flex items-center text-xs font-black text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-yellow-700 mr-1.5" />
                  TECHNICAL SCORE {device.rating}
                </div>
              </div>
              <h2 className="text-6xl font-black tracking-tighter leading-[0.85] uppercase">{device.name}</h2>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-black text-primary">₹{device.price.toLocaleString('en-IN')}</span>
                <span className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Current Market Value</span>
              </div>
            </div>

            {/* Quick Specs Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-8 bg-card rounded-3xl border-2 border-border shadow-inner">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Cpu className="w-4 h-4 stroke-[2.5px]" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">Processor</span>
                </div>
                <p className="font-black text-sm leading-tight uppercase">{getHighlight('Processor') || getHighlight('Chipset')}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="w-4 h-4 stroke-[2.5px]" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">Memory</span>
                </div>
                <p className="font-black text-sm leading-tight uppercase">{getHighlight('RAM') || getHighlight('Memory')}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Layout className="w-4 h-4 stroke-[2.5px]" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">Visuals</span>
                </div>
                <p className="font-black text-sm leading-tight uppercase">{getHighlight('Display')}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <HardDrive className="w-4 h-4 stroke-[2.5px]" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">Storage</span>
                </div>
                <p className="font-black text-sm leading-tight uppercase">{getHighlight('Storage')}</p>
              </div>
            </div>

            {/* Detailed Technical Stack */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-muted-foreground">Full Technical Stack</h3>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="grid grid-cols-1 gap-4">
                {Object.entries(device.specifications).map(([key, value]) => (
                  <div key={key} className="bg-card group p-6 flex flex-col sm:flex-row sm:items-center justify-between border-2 border-border rounded-2xl hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-3 mb-2 sm:mb-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="font-black text-muted-foreground text-[10px] uppercase tracking-widest">{key}</span>
                    </div>
                    <span className="font-black text-foreground text-sm uppercase text-left sm:text-right max-w-lg">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Action Hub */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-card p-10 rounded-[2.5rem] border-4 border-primary/5 shadow-2xl space-y-10">
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Distribution</p>
                    <p className="font-black text-sm uppercase">Global Express</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Certification</p>
                    <p className="font-black text-sm uppercase">Official OEM Warranty</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Info className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Data Integrity</p>
                    <p className="font-black text-sm uppercase">Verified May 2024</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Button asChild size="lg" className="w-full font-black text-xs uppercase tracking-[0.2em] h-16 rounded-3xl shadow-xl shadow-primary/20">
                  <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                    Official Portal <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button size="lg" variant="secondary" className="w-full font-black text-xs uppercase tracking-[0.2em] h-16 rounded-3xl border-2">
                  Bookmark Entry
                </Button>
              </div>
            </div>
            
            <div className="bg-muted/30 p-8 rounded-[2rem] text-center border-2 border-dashed">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-2">Registry ID</p>
              <p className="text-xs font-mono font-bold uppercase">{device.id.replace(/-/g, ':')}</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
