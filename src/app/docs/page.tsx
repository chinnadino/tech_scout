'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ChevronLeft, BookOpen, Layers, Cpu, ShieldCheck, Globe, Zap, Database, Terminal } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DocumentationPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background pb-24">
      <nav className="bg-card/95 backdrop-blur-md border-b-4 border-primary/10 py-6 px-8 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => router.push('/')} 
              className="rounded-full h-10 w-10 border-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary leading-none">System Registry</span>
              <h1 className="text-xl font-black tracking-tighter uppercase">Technical Documentation</h1>
            </div>
          </div>
          <div className="bg-primary/10 px-4 py-2 rounded-xl border-2 border-primary/20">
            <span className="text-xs font-black text-primary uppercase">v1.2.0 Stable</span>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-8 py-16 space-y-12">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <BookOpen className="w-6 h-6 stroke-[3px]" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Project Blueprint</span>
          </div>
          <h2 className="text-6xl font-black tracking-tighter uppercase leading-[0.85]">DeviceDigest<br/><span className="text-primary">Technical Manual</span></h2>
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm max-w-2xl">
            A high-density technical registry and comparison engine designed for the Indian consumer electronics market.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-2 border-border/50 bg-card rounded-[2rem] overflow-hidden">
            <CardHeader className="bg-muted/5 flex flex-row items-center gap-4 p-8">
              <div className="bg-primary/10 p-3 rounded-2xl">
                <Cpu className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-black uppercase tracking-tighter">Tech Stack</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Framework</span>
                <span className="text-sm font-black uppercase">Next.js 15 (App Router)</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">UI Library</span>
                <span className="text-sm font-black uppercase">ShadCN UI + Tailwind CSS</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">AI Engine</span>
                <span className="text-sm font-black uppercase">Genkit + Gemini 2.5 Flash</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase">Database Architecture</span>
                <span className="text-sm font-black uppercase">High-Density Static Registry</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-border/50 bg-card rounded-[2rem] overflow-hidden">
            <CardHeader className="bg-muted/5 flex flex-row items-center gap-4 p-8">
              <div className="bg-primary/10 p-3 rounded-2xl">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-black uppercase tracking-tighter">Market Integration</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Region</span>
                <span className="text-sm font-black uppercase">India (Verified)</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Currency</span>
                <span className="text-sm font-black uppercase">INR (₹)</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Retail Portals</span>
                <span className="text-sm font-black uppercase">Amazon.in, Flipkart, Official</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase">Verification</span>
                <span className="text-sm font-black uppercase">OEM Data Integrity Check</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <Layers className="w-6 h-6 text-primary stroke-[3px]" />
            <h3 className="text-2xl font-black tracking-tighter uppercase">Engineering Core</h3>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-2 border-border/50 rounded-[1.5rem] bg-card px-6 overflow-hidden">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4 text-left">
                  <div className="bg-muted p-2 rounded-lg">
                    <Database className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-tight">Data Schema & Density</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Registry Architecture</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 space-y-4 text-muted-foreground font-medium">
                <p>The system utilizes a split-data architecture to maintain high density without performance degradation. Smartphones and Laptops are categorized into specialized modules.</p>
                <div className="bg-muted/50 p-4 rounded-xl space-y-2">
                  <p className="text-[10px] font-black uppercase text-primary">Key Metrics Recorded:</p>
                  <ul className="grid grid-cols-2 gap-2 text-[11px] font-bold">
                    <li>• PWM Dimming Frequencies (Hz)</li>
                    <li>• NPU AI Performance (TOPS)</li>
                    <li>• Graphics Total Power (TGP)</li>
                    <li>• Thermal Cooling Architecture</li>
                    <li>• Delta-E Color Accuracy</li>
                    <li>• Display Peak Brightness (Nits)</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-2 border-border/50 rounded-[1.5rem] bg-card px-6 overflow-hidden">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4 text-left">
                  <div className="bg-muted p-2 rounded-lg">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-tight">AI Insights Engine</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Genkit Integration</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 space-y-4 text-muted-foreground font-medium">
                <p>Powered by Google Genkit, the comparison matrix provides real-time expert summaries. It analyzes raw technical data to provide a human-readable synthesis of device advantages.</p>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <pre className="text-[10px] font-code overflow-x-auto">
{`const prompt = ai.definePrompt({
  name: 'comparisonPrompt',
  input: { schema: DeviceSpecsSchema },
  output: { schema: z.string() },
  prompt: 'You are an expert reviewer...'
});`}
                  </pre>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-2 border-border/50 rounded-[1.5rem] bg-card px-6 overflow-hidden">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4 text-left">
                  <div className="bg-muted p-2 rounded-lg">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-tight">Data Integrity Protocol</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quality Assurance</span>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 space-y-4 text-muted-foreground font-medium">
                <p>Every device entry in the 100+ registry undergoes a verification process to ensure the specifications match OEM-published datasheets. Links are programmatically validated for regional availability in India.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section className="bg-primary/5 rounded-[3rem] p-12 border-4 border-dashed border-primary/20 space-y-6">
          <div className="flex items-center gap-4">
            <Terminal className="w-8 h-8 text-primary" />
            <h4 className="text-3xl font-black uppercase tracking-tighter">Developer Notes</h4>
          </div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest leading-relaxed">
            This prototype is built with a focus on "Industrial UI Design"—prioritizing high information density, heavy typography, and responsive grid layouts. The blue-accented theme is enforced globally via CSS variables in <code className="text-primary">globals.css</code>.
          </p>
          <div className="flex gap-4">
            <Button className="rounded-full font-black uppercase tracking-widest text-[10px] px-8 h-12 shadow-lg shadow-primary/20" asChild>
              <a href="https://github.com/firebase" target="_blank">Repository Access</a>
            </Button>
            <Button variant="outline" className="rounded-full font-black uppercase tracking-widest text-[10px] px-8 h-12 border-2" onClick={() => router.push('/')}>
              Return to Matrix
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
