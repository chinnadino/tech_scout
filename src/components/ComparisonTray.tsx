
'use client';

import { Device } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { X, ArrowRightLeft } from 'lucide-react';
import Link from 'next/link';

interface ComparisonTrayProps {
  selectedDevices: Device[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ComparisonTray({ selectedDevices, onRemove, onClear }: ComparisonTrayProps) {
  if (selectedDevices.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl">
      <div className="bg-card shadow-2xl rounded-2xl border-2 border-primary/20 p-4 flex flex-col sm:flex-row items-center gap-4 animate-in slide-in-from-bottom-10 fade-in duration-300">
        <div className="flex-1 flex gap-3 overflow-x-auto w-full no-scrollbar pb-1 sm:pb-0">
          {selectedDevices.map((device) => (
            <div 
              key={device.id} 
              className="flex items-center bg-muted/50 rounded-lg px-3 py-2 border border-border whitespace-nowrap min-w-0"
            >
              <span className="text-xs font-semibold truncate max-w-[150px]">{device.name}</span>
              <button 
                onClick={() => onRemove(device.id)}
                className="ml-2 p-1 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {[...Array(3 - selectedDevices.length)].map((_, i) => (
            <div 
              key={`empty-${i}`} 
              className="flex items-center justify-center bg-muted/20 rounded-lg px-3 py-2 border border-dashed border-border text-muted-foreground text-[10px] font-medium min-w-[100px]"
            >
              Add Device
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClear}
            className="text-xs text-muted-foreground hover:text-destructive"
          >
            Clear
          </Button>
          <Button 
            asChild 
            disabled={selectedDevices.length < 2}
            className="bg-primary hover:bg-primary/90 text-white flex-1 sm:flex-none shadow-lg shadow-primary/20"
          >
            <Link href={`/compare?ids=${selectedDevices.map(d => d.id).join(',')}`}>
              <ArrowRightLeft className="w-4 h-4 mr-2" />
              Compare ({selectedDevices.length})
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
