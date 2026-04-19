
'use client';

import { useState, useMemo } from 'react';
import { MOCK_DEVICES, type DeviceCategory, type Device } from '@/lib/data';
import { DeviceCard } from '@/components/DeviceCard';
import { ComparisonTray } from '@/components/ComparisonTray';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, SlidersHorizontal, PackageOpen } from 'lucide-react';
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
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Section */}
      <header className="bg-primary/5 border-b py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground mb-2">
                Device<span className="text-primary">Digest</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl">
                Expert specifications and side-by-side comparisons for the latest mobiles and laptops.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative group flex-grow md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input 
                  placeholder="Search devices or brands..." 
                  className="pl-10 h-11 bg-card border-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-primary shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-11 w-11">
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters and sorting */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Tabs 
            value={activeCategory} 
            onValueChange={(val) => setActiveCategory(val as any)}
            className="bg-muted p-1 rounded-lg"
          >
            <TabsList className="bg-transparent h-9">
              <TabsTrigger value="All" className="px-6 text-xs uppercase tracking-wider font-semibold">All Devices</TabsTrigger>
              <TabsTrigger value="Smartphone" className="px-6 text-xs uppercase tracking-wider font-semibold">Smartphones</TabsTrigger>
              <TabsTrigger value="Laptop" className="px-6 text-xs uppercase tracking-wider font-semibold">Laptops</TabsTrigger>
            </TabsList>
          </Tabs>

          <p className="text-sm text-muted-foreground font-medium">
            Showing <span className="text-foreground font-bold">{filteredDevices.length}</span> devices
          </p>
        </div>

        {/* Catalog Grid */}
        {filteredDevices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-700">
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
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-muted p-6 rounded-full mb-4">
              <PackageOpen className="w-12 h-12 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-bold mb-2">No devices found</h3>
            <p className="text-muted-foreground">Try adjusting your search query or category filter.</p>
            <Button variant="link" className="mt-2 text-primary" onClick={() => {setSearchQuery(''); setActiveCategory('All');}}>
              Clear all filters
            </Button>
          </div>
        )}
      </main>

      {/* Comparison Tray Component */}
      <ComparisonTray 
        selectedDevices={selectedDevices} 
        onRemove={(id) => setSelectedDevices(prev => prev.filter(d => d.id !== id))}
        onClear={clearComparison}
      />
    </div>
  );
}
