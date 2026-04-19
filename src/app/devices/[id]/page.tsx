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
  Info,
  Layers,
  Camera,
  Battery,
  Box,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function DeviceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const device = MOCK_DEVICES.find(d => d.id === id);

  if (!device) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tighter">Entry Not Found</h1>
        <Button asChild className="mt-6 rounded-full font-black">
          <Link href="/">Return to Catalog</Link>
        </Button>
      </div>
    );
  }

  // Categorization Logic
  const categories = [
    {
      title: 'Visual Architecture',
      icon: Layout,
      keys: ['Display', 'Display Type', 'Display Size', 'Resolution', 'Refresh Rate', 'Brightness', 'Protection', 'PPI']
    },
    {
      title: 'Computation Engine',
      icon: Cpu,
      keys: ['Processor', 'Chipset', 'CPU', 'GPU', 'RAM', 'Memory', 'Storage', 'Neural Engine', 'NPU']
    },
    {
      title: 'Optics System',
      icon: Camera,
      keys: ['Main Camera', 'Selfie Camera', 'Sensor', 'Video Recording', 'Lenses']
    },
    {
      title: 'Power & Energy',
      icon: Battery,
      keys: ['Battery', 'Charging', 'Charging Speed', 'Adapter']
    },
    {
      title: 'Physical Matrix',
      icon: Box,
      keys: ['Build', 'Build Material', 'Dimensions', 'Weight', 'Water Resistance', 'IP Rating']
    },
    {
      title: 'Connectivity & OS',
      icon: Globe,
      keys: ['OS', 'Connectivity', 'Wireless', 'NFC', 'Ports', 'SIM Slot']
    }
  ];

  const getSpecValue = (key: string) => {
    // Case insensitive search
    const foundKey = Object.keys(device.specifications).find(k => k.toLowerCase() === key.toLowerCase());
    return foundKey ? device.specifications[foundKey] : null;
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Precision Navigation */}
      <nav className="bg-card/80 backdrop-blur-md border-b-2 py-4 px-8 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => router.back()} 
              className="rounded-full h-10 w-10 border-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="hidden sm:block h-8 w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary leading-none">Catalog Entry</span>
              <h1 className="text-xl font-black tracking-tighter uppercase">{device.name}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="ghost" className="rounded-full font-black text-[10px] uppercase tracking-widest px-6 h-10 border-2">
              <Share2 className="w-3.5 h-3.5 mr-2" /> Share Spec
            </Button>
            <Button asChild className="rounded-full font-black text-[10px] uppercase tracking-widest px-8 h-10 shadow-lg shadow-primary/20">
              <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                Official Site <ExternalLink className="w-3.5 h-3.5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Technical Content */}
          <div className="lg:col-span-8 space-y-20">
            
            {/* Identity Header */}
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-4">
                <Badge className="bg-primary text-white px-4 py-1.5 text-[10px] uppercase font-black tracking-[0.2em] rounded-lg">
                  {device.category}
                </Badge>
                <div className="flex items-center text-[10px] font-black text-yellow-700 bg-yellow-100 border border-yellow-200 px-4 py-1.5 rounded-lg uppercase tracking-widest">
                  <Star className="w-3.5 h-3.5 fill-yellow-700 mr-2" />
                  Technical Score {device.rating}
                </div>
                <div className="bg-muted/50 border-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  Registry: {device.id}
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-black text-primary uppercase tracking-[0.4em]">{device.brand}</p>
                <h2 className="text-8xl font-black tracking-tighter leading-[0.8] uppercase">{device.name}</h2>
              </div>

              <div className="flex items-baseline gap-6 border-l-8 border-primary pl-8 py-2">
                <span className="text-6xl font-black tracking-tighter">₹{device.price.toLocaleString('en-IN')}</span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none">Official MSRP</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">In Indian Rupees</span>
                </div>
              </div>
            </div>

            {/* Categorized Specifications Grid */}
            <section className="space-y-12">
              <div className="flex items-center gap-4">
                <Layers className="w-6 h-6 text-primary stroke-[3px]" />
                <h3 className="text-2xl font-black tracking-tighter uppercase">Technical Datasheet</h3>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {categories.map((cat) => {
                  const availableSpecs = cat.keys
                    .map(key => ({ key, value: getSpecValue(key) }))
                    .filter(spec => spec.value !== null);

                  if (availableSpecs.length === 0) return null;

                  return (
                    <div key={cat.title} className="bg-card rounded-[2rem] border-2 border-border p-8 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="bg-primary/5 p-3 rounded-2xl">
                          <cat.icon className="w-5 h-5 text-primary stroke-[2.5px]" />
                        </div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-foreground">{cat.title}</h4>
                      </div>
                      <div className="space-y-6">
                        {availableSpecs.map((spec) => (
                          <div key={spec.key} className="flex flex-col gap-1 border-l-2 border-muted pl-4 hover:border-primary transition-colors">
                            <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{spec.key}</span>
                            <span className="text-sm font-black text-foreground/90 uppercase leading-tight">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Uncategorized Specs */}
              <div className="bg-muted/10 rounded-[2rem] border-2 border-dashed border-border p-8">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6 text-center">Extended Specifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {Object.entries(device.specifications).map(([key, value]) => {
                    const isCategorized = categories.some(cat => cat.keys.some(k => k.toLowerCase() === key.toLowerCase()));
                    if (isCategorized) return null;
                    return (
                      <div key={key} className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60">{key}</span>
                        <span className="text-xs font-black uppercase">{value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Precision Action Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div className="bg-card p-10 rounded-[3rem] border-4 border-primary/5 shadow-2xl space-y-12">
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Availability</p>
                    <p className="font-black text-sm uppercase">Express Deployment</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Integrity</p>
                    <p className="font-black text-sm uppercase">Verified Manufacturer Data</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Info className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1.5">Matrix ID</p>
                    <p className="font-mono text-xs font-bold uppercase">{device.id}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8 border-t border-border">
                <Button asChild size="lg" className="w-full font-black text-[10px] uppercase tracking-[0.2em] h-16 rounded-3xl shadow-xl shadow-primary/20">
                  <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                    Access Official Portal <ExternalLink className="w-4 h-4 ml-3" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="w-full font-black text-[10px] uppercase tracking-[0.2em] h-16 rounded-3xl border-2">
                  Bookmark Entry
                </Button>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-[2.5rem] border-2 border-primary/10 text-center">
              <div className="flex flex-col items-center gap-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Popularity Index</span>
                <div className="flex items-center gap-4 w-full">
                   <div className="flex-1 bg-border h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" 
                      style={{ width: `${device.popularity}%` }}
                    />
                  </div>
                  <span className="text-xs font-black text-primary">{device.popularity}%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
