import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center gap-2", className)}>
        <div className="relative size-8">
            <svg
                viewBox="0 0 200 173.21"
                className="absolute inset-0 size-full fill-primary"
            >
                <path d="M150,0H50L0,86.6l50,86.6h100l50-86.6L150,0z" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-headline text-4xl font-bold text-primary-foreground select-none -mt-1">X</span>
                <BrainCircuit className="absolute size-5 text-accent" />
            </div>
        </div>
        <span className="text-xl font-semibold">Delta-X</span>
    </div>
  );
}
