'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { MOCK_DEVICES, type DeviceCategory, type Device } from '@/lib/data';
import { DeviceCard } from '@/components/DeviceCard';
import { ComparisonTray } from '@/components/ComparisonTray';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, SlidersHorizontal, Layers, Filter, Star, Smartphone, Laptop, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { useRouter } from 'next/navigation';

export default function CatalogPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState<DeviceCategory | 'All'>('All');
  const [selectedDevices, setSelectedDevices] = useState<Device[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Advanced Filter State
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 500000]);
  const [minRating, setMinRating] = useState<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle outside click to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allBrandsByCategory = useMemo(() => {
    const brands = new Set(
      MOCK_DEVICES
        .filter(d => activeCategory === 'All' || d.category === activeCategory)
        .map(d => d.brand)
    );
    return Array.from(brands).sort();
  }, [activeCategory]);

  const maxPriceInCatalog = useMemo(() => {
    return Math.max(...MOCK_DEVICES.map(d => d.price), 500000);
  }, []);

  useEffect(() => {
    if (mounted) {
      setPriceRange([0, maxPriceInCatalog]);
    }
  }, [mounted, maxPriceInCatalog]);

  useEffect(() => {
    if (activeCategory !== 'All') {
      const validBrands = new Set(MOCK_DEVICES.filter(d => d.category === activeCategory).map(d => d.brand));
      setSelectedBrands(prev => prev.filter(brand => validBrands.has(brand)));
    }
  }, [activeCategory]);

  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return MOCK_DEVICES.filter(device => 
      device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.brand.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 6);
  }, [searchQuery]);

  const filteredDevices = useMemo(() => {
    return MOCK_DEVICES.filter(device => {
      const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            device.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || device.category === activeCategory;
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(device.brand);
      const matchesPrice = device.price >= priceRange[0] && device.price <= priceRange[1];
      const matchesRating = device.rating >= minRating;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating;
    });
  }, [searchQuery, activeCategory, selectedBrands, priceRange, minRating]);

  const toggleComparison = (device: Device) => {
    setSelectedDevices(prev => {
      const isSelected = prev.find(d => d.id === device.id);
      if (isSelected) {
        return prev.filter(d => d.id !== device.id);
      }
      if (prev.length >= 3) return prev;
      return [...prev, device];
    });
  };

  const resetFilters = () => {
    setSelectedBrands([]);
    setPriceRange([0, maxPriceInCatalog]);
    setMinRating(0);
    setSearchQuery('');
    setActiveCategory('All');
  };

  const activeFilterCount = (selectedBrands.length > 0 ? 1 : 0) + 
                            (minRating > 0 ? 1 : 0) + 
                            (priceRange[1] < maxPriceInCatalog || priceRange[0] > 0 ? 1 : 0) +
                            (activeCategory !== 'All' ? 1 : 0);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="bg-card border-b-4 border-primary/10 pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Layers className="w-8 h-8 stroke-[3px]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">TechScout Engine</span>
              </div>
              <h1 className="text-6xl font-black font-headline tracking-tighter text-foreground leading-[0.85]">
                TECHNICAL<br/><span className="text-primary">CATALOG</span>
              </h1>
              <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest max-w-lg mt-4">
                High-density engineering data, benchmarks, and Indian market registry.
              </p>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-96" ref={containerRef}>
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground transition-colors group-focus-within:text-primary stroke-[3px]" />
                <Input 
                  placeholder="Search TechScout catalog..." 
                  className="pl-12 h-14 bg-muted/30 border-2 border-transparent focus-visible:border-primary focus-visible:ring-0 rounded-2xl font-bold transition-all shadow-inner"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                />
                
                {/* Search Suggestions Dropdown */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-card border-2 border-primary/20 rounded-2xl shadow-2xl z-[60] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <ScrollArea className="max-h-[360px]">
                      <div className="p-2 space-y-1">
                        <div className="px-4 py-2 text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground bg-muted/20 rounded-lg mb-1">
                          Registry Matches
                        </div>
                        {searchSuggestions.map((device) => (
                          <button
                            key={device.id}
                            className="w-full flex items-center justify-between p-4 hover:bg-primary/5 rounded-xl transition-colors group/item text-left border-2 border-transparent hover:border-primary/10"
                            onClick={() => {
                              router.push(`/devices/${device.id}`);
                              setShowSuggestions(false);
                            }}
                          >
                            <div className="flex flex-col">
                              <span className="text-[10px] font-black uppercase tracking-widest text-primary leading-none mb-1">{device.brand}</span>
                              <span className="text-sm font-black uppercase tracking-tight">{device.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge variant="secondary" className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md">
                                {device.category}
                              </Badge>
                              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover/item:text-primary transition-transform group-hover/item:translate-x-1" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </ScrollArea>
                    <div className="bg-muted/30 p-3 text-center border-t border-border">
                      <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Press Enter for full results view
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold border-2 hover:bg-muted relative">
                      <SlidersHorizontal className="w-4 h-4 mr-2" /> 
                      Refine Search
                      {activeFilterCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-background">
                          {activeFilterCount}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
                    <SheetHeader className="p-6 border-b">
                      <div className="flex items-center justify-between">
                        <SheetTitle className="text-2xl font-black uppercase tracking-tighter">Refine Matrix</SheetTitle>
                        <Button variant="ghost" size="sm" onClick={resetFilters} className="text-[10px] font-black uppercase tracking-widest">
                          Reset Parameters
                        </Button>
                      </div>
                      <SheetDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        Adjust filters for targeted technical comparison.
                      </SheetDescription>
                    </SheetHeader>
                    
                    <ScrollArea className="flex-1 px-6">
                      <div className="py-8 space-y-10">
                        <div className="space-y-6">
                          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">1. Choose Registry Type</Label>
                          <RadioGroup 
                            value={activeCategory} 
                            onValueChange={(v) => setActiveCategory(v as any)}
                            className="grid grid-cols-3 gap-2"
                          >
                            <div>
                              <RadioGroupItem value="All" id="all-type" className="peer sr-only" />
                              <Label
                                htmlFor="all-type"
                                className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                              >
                                <Layers className="mb-2 h-5 w-5" />
                                <span className="text-[9px] font-black uppercase">Complete</span>
                              </Label>
                            </div>
                            <div>
                              <RadioGroupItem value="Smartphone" id="phone-type" className="peer sr-only" />
                              <Label
                                htmlFor="phone-type"
                                className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                              >
                                <Smartphone className="mb-2 h-5 w-5" />
                                <span className="text-[9px] font-black uppercase">Mobiles</span>
                              </Label>
                            </div>
                            <div>
                              <RadioGroupItem value="Laptop" id="laptop-type" className="peer sr-only" />
                              <Label
                                htmlFor="laptop-type"
                                className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                              >
                                <Laptop className="mb-2 h-5 w-5" />
                                <span className="text-[9px] font-black uppercase">Laptops</span>
                              </Label>
                            </div>
                          </RadioGroup>
                        </div>

                        <Separator />

                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">2. Price Matrix (₹)</Label>
                            <span className="text-xs font-black tabular-nums">
                              ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                            </span>
                          </div>
                          <Slider
                            defaultValue={[0, maxPriceInCatalog]}
                            max={maxPriceInCatalog}
                            step={1000}
                            value={priceRange}
                            onValueChange={setPriceRange}
                            className="py-4"
                          />
                        </div>

                        <Separator />

                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">3. Brand Distribution</Label>
                            <span className="text-[9px] font-bold text-muted-foreground uppercase">{allBrandsByCategory.length} Relevant</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            {allBrandsByCategory.map((brand) => (
                              <div key={brand} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={`brand-${brand}`} 
                                  checked={selectedBrands.includes(brand)}
                                  onCheckedChange={(checked) => {
                                    setSelectedBrands(prev => 
                                      checked 
                                      ? [...prev, brand] 
                                      : prev.filter(b => b !== brand)
                                    );
                                  }}
                                />
                                <Label 
                                  htmlFor={`brand-${brand}`}
                                  className="text-xs font-bold uppercase tracking-tight cursor-pointer"
                                >
                                  {brand}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-6">
                          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">4. Engineering Rating Score</Label>
                          <div className="flex gap-2">
                            {[0, 3, 4, 4.5, 4.8].map((rating) => (
                              <Button
                                key={rating}
                                variant={minRating === rating ? "default" : "outline"}
                                size="sm"
                                onClick={() => setMinRating(rating)}
                                className="flex-1 h-10 rounded-xl text-[10px] font-black"
                              >
                                {rating === 0 ? "ALL" : (
                                  <span className="flex items-center">
                                    {rating}<Star className="w-3 h-3 ml-1 fill-current" />
                                  </span>
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </ScrollArea>

                    <SheetFooter className="p-6 border-t bg-muted/20">
                      <SheetClose asChild>
                        <Button className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                          Apply Registry Parameters
                        </Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <div className="bg-primary/5 px-4 flex items-center rounded-xl border-2 border-primary/20">
                  <span className="text-xs font-black text-primary uppercase">{filteredDevices.length} ENTRIES FOUND</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-center mb-16">
          <Tabs 
            value={activeCategory} 
            onValueChange={(val) => setActiveCategory(val as any)}
            className="bg-muted/50 p-1.5 rounded-2xl border-2 border-border/50"
          >
            <TabsList className="bg-transparent h-12 gap-1">
              <TabsTrigger value="All" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">All Registry</TabsTrigger>
              <TabsTrigger value="Smartphone" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">Smartphones</TabsTrigger>
              <TabsTrigger value="Laptop" className="px-8 h-full text-[10px] uppercase tracking-[0.2em] font-black data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl transition-all">Laptops</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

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
            <Filter className="w-16 h-16 text-muted-foreground/30 mb-6" />
            <h3 className="text-2xl font-black mb-3 uppercase tracking-tighter">Matrix Mismatch</h3>
            <p className="text-muted-foreground font-medium uppercase text-xs tracking-widest">No registry entries meet the current technical parameters.</p>
            <Button variant="link" className="mt-6 text-primary font-black uppercase tracking-widest" onClick={resetFilters}>
              Reset Matrix Configuration
            </Button>
          </div>
        )}
      </main>

      <ComparisonTray 
        selectedDevices={selectedDevices} 
        onRemove={(id) => setSelectedDevices(prev => prev.filter(d => d.id !== id))}
        onClear={() => setSelectedDevices([])}
      />
    </div>
  );
}
