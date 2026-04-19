
'use client';

import { useState, useMemo } from 'react';
import { MOCK_DEVICES, type DeviceCategory, type Device } from '@/lib/data';
import { DeviceCard } from '@/components/DeviceCard';
import { ComparisonTray } from '@/components/ComparisonTray';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, SlidersHorizontal, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DeviceCategory | 'All'>('All');
  const [selectedDevices, setSelectedDevices] = useState<Device[]>([]);

  const filteredDevices = useMemo(() => {
    return MOCK_DEVICES.filter(device => {
      const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            device.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || device.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const toggleComparison = (device: Device) => {
    setSelectedDevices(prev => {
      const isSelected = prev.find(d => d.id === device.id);
      if (isSelected) {
        return prev.filter(d => d.id !== device.id);
      }
      if (prev.length >= 3) {
        return prev; // Limit to 3
      }
      return [...prev, device];
    });
  };

  const clearComparison = () => setSelectedDevices([]);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Dynamic Header */}
      <header className="bg-card border-b-4 border-primary/10 pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Layers className="w-8 h-8 stroke-[3px]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Tech Intelligence</span>
              </div>
              <h1 className="text-6xl font-black font-headline tracking-tighter text-foreground leading-[0.85]">
                DEVICE<br/><span className="text-primary">SPECIFICATIONS</span>
              </h1>
              <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest max-w-lg mt-4">
                Raw technical data, benchmarks, and deep-dive comparisons.
              </p>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-96">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors group-focus-within:text-primary stroke-[3px]" />
                <Input 
                  placeholder="Search technical catalog..." 
                  className="pl-12 h-14 bg-muted/30 border-2 border-transparent focus-visible:border-primary focus-visible:ring-0 rounded-2xl font-bold transition-all shadow-inner"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                 <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold border-2 hover:bg-muted">
                  <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
                </Button>
                <div className="bg-primary/5 px-4 flex items-center rounded-xl border-2 border-primary/20">
                  <span className="text-xs font-black text-primary uppercase">{filteredDevices.length} ENTRIES</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Navigation Filters */}
        <div className="flex items-center justify-center mb-16">
          <Tabs 
            value={activeCategory} 
            onValueChange={(val) => setActiveCategory(val as any)}
            className="bg-muted/50 p-1.5 rounded-2xl border-2 border-border/50"
          >
            <TabsList className="bg-transparent h-12 gap-1">
              <TabsTrigger value="All" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">All Specs</TabsTrigger>
              <TabsTrigger value="Smartphone" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">Smartphones</TabsTrigger>
              <TabsTrigger value="Laptop" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">Laptops</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Data Grid */}
        {filteredDevices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDevices.map(device => (
              <DeviceCard 
                key={device.id} 
                device={device} 
                isSelectedForComparison={selectedDevices.some(d => d.id === device.id)}
                onToggleComparison={toggleComparison}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-muted/20 rounded-[3rem] border-4 border-dashed border-border">
            <h3 className="text-2xl font-black mb-3 uppercase tracking-tighter">Database empty</h3>
            <p className="text-muted-foreground font-medium uppercase text-xs tracking-widest">No specifications match your search query.</p>
            <Button variant="link" className="mt-6 text-primary font-black uppercase tracking-widest" onClick={() => {setSearchQuery(''); setActiveCategory('All');}}>
              Reset Database
            </Button>
          </div>
        )}
      </main>

      <ComparisonTray 
        selectedDevices={selectedDevices} 
        onRemove={(id) => setSelectedDevices(prev => prev.filter(d => d.id !== id))}
        onClear={clearComparison}
      />
    </div>
  );
}
