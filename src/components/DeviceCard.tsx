
'use client';

import Link from 'next/link';
import { type Device } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Plus, Check, ExternalLink } from 'lucide-react';

interface DeviceCardProps {
  device: Device;
  isSelectedForComparison: boolean;
  onToggleComparison: (device: Device) => void;
}

export function DeviceCard({ device, isSelectedForComparison, onToggleComparison }: DeviceCardProps) {
  return (
    <Card className="group flex flex-col h-full hover:shadow-lg transition-all duration-300 bg-card border-2 border-border/50 hover:border-primary/50">
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start gap-2 mb-2">
          <Badge variant="secondary" className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest">
            {device.category}
          </Badge>
          <div className="flex items-center text-xs font-bold text-yellow-600 bg-yellow-50 px-1.5 py-0.5 rounded">
            <Star className="w-3 h-3 fill-yellow-600 mr-1" />
            {device.rating}
          </div>
        </div>
        <h3 className="font-headline font-extrabold text-xl leading-tight group-hover:text-primary transition-colors">
          {device.name}
        </h3>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-1">{device.brand}</p>
      </CardHeader>

      <CardContent className="p-5 flex-grow">
        <div className="mb-4">
          <span className="text-2xl font-black text-foreground">₹{device.price.toLocaleString('en-IN')}</span>
          <span className="text-[10px] text-muted-foreground ml-1 uppercase font-bold tracking-tighter">MSRP</span>
        </div>
        
        <div className="space-y-2 pt-4 border-t border-border/30">
          {Object.entries(device.specifications).slice(0, 4).map(([key, value]) => (
            <div key={key} className="flex justify-between text-xs items-center">
              <span className="text-muted-foreground font-semibold uppercase text-[10px] tracking-tight">{key}</span>
              <span className="font-bold truncate max-w-[140px] text-foreground/80">{value}</span>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex gap-2">
        <Button asChild variant="outline" className="flex-1 text-xs font-bold h-10 border-2">
          <Link href={`/devices/${device.id}`}>Full Specs</Link>
        </Button>
        <Button 
          variant={isSelectedForComparison ? "default" : "secondary"}
          className={`flex-1 text-xs font-bold h-10 ${isSelectedForComparison ? 'bg-primary text-white shadow-md' : 'border-2 border-transparent'}`}
          onClick={() => onToggleComparison(device)}
        >
          {isSelectedForComparison ? (
            <><Check className="w-4 h-4 mr-1.5 stroke-[3px]" /> Added</>
          ) : (
            <><Plus className="w-4 h-4 mr-1.5 stroke-[3px]" /> Compare</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
