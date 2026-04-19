
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import { MOCK_DEVICES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { generateProductImage } from '@/ai/flows/generate-product-image';
import { 
  ChevronLeft, 
  Star, 
  ExternalLink, 
  Share2, 
  ShieldCheck, 
  Truck,
  Sparkles,
  Loader2
} from 'lucide-react';
import Link from 'next/link';

export default function DeviceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const device = MOCK_DEVICES.find(d => d.id === id);

  const [aiImageUrl, setAiImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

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

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    try {
      const result = await generateProductImage({
        deviceName: device.name,
        category: device.category
      });
      setAiImageUrl(result.imageUrl);
      toast({
        title: "Image Generated!",
        description: "AI has created a realistic visualization of this device.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Your Google AI project might be on a tier that restricts image generation. Please check your plan.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{device.brand}</span>
            <span className="text-muted-foreground">/</span>
            <h1 className="text-sm font-bold truncate max-w-[200px]">{device.name}</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border ring-1 ring-border shadow-sm group">
              <Image 
                src={aiImageUrl || device.imageUrl} 
                alt={device.name} 
                fill 
                className="object-contain p-8"
                data-ai-hint={device.imageHint}
              />
              <div className="absolute bottom-4 right-4">
                <Button 
                  onClick={handleGenerateImage} 
                  disabled={isGenerating}
                  size="sm"
                  className="bg-accent/90 backdrop-blur hover:bg-accent text-accent-foreground border shadow-lg"
                >
                  {isGenerating ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 mr-2" />
                  )}
                  {aiImageUrl ? "Regenerate AI View" : "Generate AI View"}
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`relative aspect-square rounded-lg border overflow-hidden cursor-pointer hover:border-primary transition-colors ${i === 0 ? 'border-primary' : ''}`}>
                   <Image 
                    src={aiImageUrl || device.imageUrl} 
                    alt={`${device.name} angle ${i}`} 
                    fill 
                    className="object-contain p-2 opacity-70"
                    data-ai-hint={device.imageHint}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" className="px-3 py-1">{device.category}</Badge>
              <div className="flex items-center text-sm font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
                <Star className="w-4 h-4 fill-yellow-600 mr-1" />
                {device.rating} / 5.0
              </div>
            </div>

            <h2 className="text-4xl font-headline font-bold mb-2">{device.name}</h2>
            <p className="text-2xl text-foreground font-bold mb-6">₹{device.price.toLocaleString('en-IN')}</p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Experience the pinnacle of {device.category.toLowerCase()} technology with the {device.name}. 
              Featuring industry-leading performance and a stunning design tailored for your lifestyle.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card border shadow-sm">
                <Truck className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground">Shipping</p>
                  <p className="text-sm font-medium">Free express delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card border shadow-sm">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs font-bold uppercase text-muted-foreground">Warranty</p>
                  <p className="text-sm font-medium">2 Year Protection</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-auto">
              <Button asChild size="lg" className="flex-1 bg-primary hover:bg-primary/90 h-12 text-white shadow-lg shadow-primary/20">
                <a href={device.productUrl} target="_blank" rel="noopener noreferrer">
                  View Official Store <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 w-12 p-0">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <section className="bg-card rounded-2xl border shadow-sm overflow-hidden mb-12">
          <div className="bg-muted/50 px-6 py-4 border-b">
            <h3 className="font-headline font-bold text-lg">Detailed Specifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {Object.entries(device.specifications).map(([key, value], index) => (
              <div 
                key={key} 
                className={`flex justify-between items-center p-6 border-b md:odd:border-r ${index >= Object.entries(device.specifications).length - 2 ? 'md:border-b-0' : ''}`}
              >
                <span className="font-semibold text-muted-foreground text-sm uppercase tracking-wider">{key}</span>
                <span className="font-bold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
