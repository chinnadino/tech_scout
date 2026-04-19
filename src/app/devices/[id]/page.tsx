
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
  HardDrive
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

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">{device.brand}</span>
              <h1 className="text-lg font-black tracking-tight">{device.name}</h1>
            </div>
          </div>
          <Button size="sm" variant="outline" className="hidden sm:flex rounded-full">
            <Share2 className="w-4 h-4 mr-2" /> Share Specs
          </Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Main Info Header */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary px-3 py-1 text-xs uppercase font-bold tracking-widest">{device.category}</Badge>
                <div className="flex items-center text-sm font-bold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">
                  <Star className="w-4 h-4 fill-yellow-600 mr-1.5" />
                  {device.rating} Score
                </div>
              </div>
              <h2 className="text-5xl font-black font-headline tracking-tighter leading-none">{device.name}</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-primary">₹{device.price.toLocaleString('en-IN')}</span>
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Market Price</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-8 border-y border-border/50">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Cpu className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Processor</span>
                </div>
                <p className="font-bold text-sm leading-tight">{device.specifications['Processor'] || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Memory</span>
                </div>
                <p className="font-bold text-sm leading-tight">{device.specifications['RAM'] || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Layout className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Display</span>
                </div>
                <p className="font-bold text-sm leading-tight">{device.specifications['Display'] || device.specifications['Main Display'] || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <HardDrive className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Storage</span>
                </div>
                <p className="font-bold text-sm leading-tight">{device.specifications['Storage'] || 'N/A'}</p>
              </div>
            </div>

            <section className="space-y-6">
              <h3 className="text-2xl font-black tracking-tight border-l-4 border-primary pl-4 uppercase text-xs sm:text-lg">Detailed Technical Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border/50 rounded-2xl overflow-hidden border border-border">
                {Object.entries(device.specifications).map(([key, value]) => (
                  <div key={key} className="bg-card p-6 flex flex-col justify-center">
                    <span className="font-bold text-muted-foreground text-[10px] uppercase tracking-[0.2em] mb-1">{key}</span>
                    <span className="font-black text-foreground text-lg">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Action Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-card p-8 rounded-3xl border-2 border-primary/10 shadow-xl space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-2xl group-hover:bg-primary/20 transition-colors">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Delivery</p>
                    <p className="font-bold text-sm">Pan-India Express</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="bg-primary/10 p-3 rounded-2xl group-hover:bg-primary/20 transition-colors">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Warranty</p>
                    <p className="font-bold text-sm">2 Year Official Support</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button asChild size="lg" className="w-full font-black text-sm uppercase tracking-widest h-14 rounded-2xl shadow-lg shadow-primary/25">
                  <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                    Official Store <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button size="lg" variant="secondary" className="w-full font-black text-sm uppercase tracking-widest h-14 rounded-2xl">
                  Add to Comparison
                </Button>
              </div>
            </div>
            
            <div className="bg-muted/30 p-6 rounded-2xl text-center space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Last updated</p>
              <p className="text-sm font-medium">May 2024 Market Data</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
