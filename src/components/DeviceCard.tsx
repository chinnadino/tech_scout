
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { type Device } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Plus, Check } from 'lucide-react';

interface DeviceCardProps {
  device: Device;
  isSelectedForComparison: boolean;
  onToggleComparison: (device: Device) => void;
}

export function DeviceCard({ device, isSelectedForComparison, onToggleComparison }: DeviceCardProps) {
  return (
    <Card className="group overflow-hidden flex flex-col h-full hover:shadow-lg transition-all duration-300 bg-card border-none ring-1 ring-border">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={device.imageUrl}
          alt={device.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={device.imageHint}
        />
        <div className="absolute top-2 left-2 flex gap-2">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-md">
            {device.category}
          </Badge>
          {device.popularity > 90 && (
            <Badge className="bg-primary/90 text-primary-foreground">Popular</Badge>
          )}
        </div>
      </div>
      
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-headline font-bold text-lg leading-tight group-hover:text-primary transition-colors">
            {device.name}
          </h3>
          <div className="flex items-center text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-1" />
            {device.rating}
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-medium">{device.brand}</p>
      </CardHeader>

      <CardContent className="p-4 flex-grow">
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-xl font-bold text-foreground">₹{device.price.toLocaleString('en-IN')}</span>
          <span className="text-[10px] text-muted-foreground ml-1 uppercase font-bold tracking-tighter">MSRP</span>
        </div>
        
        <div className="mt-4 space-y-2">
          {Object.entries(device.specifications).slice(0, 3).map(([key, value]) => (
            <div key={key} className="flex justify-between text-xs">
              <span className="text-muted-foreground">{key}</span>
              <span className="font-medium truncate max-w-[120px]">{value}</span>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild variant="outline" className="flex-1 text-xs h-9">
          <Link href={`/devices/${device.id}`}>Details</Link>
        </Button>
        <Button 
          variant={isSelectedForComparison ? "default" : "secondary"}
          className={`flex-1 text-xs h-9 ${isSelectedForComparison ? 'bg-accent text-accent-foreground hover:bg-accent/80' : ''}`}
          onClick={() => onToggleComparison(device)}
        >
          {isSelectedForComparison ? (
            <><Check className="w-3 h-3 mr-1" /> Added</>
          ) : (
            <><Plus className="w-3 h-3 mr-1" /> Compare</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
