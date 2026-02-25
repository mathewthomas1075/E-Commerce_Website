import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { SlidersHorizontal, Check } from "lucide-react"
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
      <SliderPrimitive.Range className="absolute h-full bg-cyan-500" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-cyan-500 bg-white ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-110" />
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-cyan-500 bg-white ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-110" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

interface FilterProps {
  priceRange: number[];
  setPriceRange: (range: number[]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  inStockOnly: boolean;
  setInStockOnly: (checked: boolean) => void;
  maxPrice: number;
}

export function ProductFilters({ 
  priceRange, 
  setPriceRange, 
  sortBy, 
  setSortBy, 
  inStockOnly, 
  setInStockOnly,
  maxPrice 
}: FilterProps) {
  
  return (
    <div className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-8 sticky top-24">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
        <SlidersHorizontal className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
        <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">Refine Search</h3>
      </div>

      {/* Sort By */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sort By</label>
        <div className="grid grid-cols-2 gap-2">
           {[
             { id: 'featured', label: 'Featured' },
             { id: 'newest', label: 'Newest' },
             { id: 'price-low', label: 'Price: Low' },
             { id: 'price-high', label: 'Price: High' },
             { id: 'rating', label: 'Top Rated' },
           ].map((option) => (
             <button
               key={option.id}
               onClick={() => setSortBy(option.id)}
               className={cn(
                 "px-3 py-2 text-xs font-medium rounded-lg border transition-all text-left",
                 sortBy === option.id 
                   ? "bg-cyan-500/10 border-cyan-500 text-cyan-700 dark:text-cyan-400" 
                   : "bg-transparent border-transparent hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400"
               )}
             >
               {option.label}
             </button>
           ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price Range</label>
          <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold">
             ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        <Slider
          defaultValue={[0, maxPrice]}
          max={maxPrice}
          step={10}
          value={priceRange}
          onValueChange={setPriceRange}
          minStepsBetweenThumbs={1}
        />
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Availability</label>
        <button
          onClick={() => setInStockOnly(!inStockOnly)}
          className="flex items-center gap-3 w-full text-left group"
        >
          <div className={cn(
            "w-5 h-5 rounded border flex items-center justify-center transition-colors",
            inStockOnly 
              ? "bg-cyan-500 border-cyan-500" 
              : "bg-transparent border-slate-300 dark:border-white/20 group-hover:border-cyan-500/50"
          )}>
            {inStockOnly && <Check className="w-3 h-3 text-white" />}
          </div>
          <span className={cn(
            "text-sm font-medium transition-colors",
            inStockOnly ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"
          )}>
            In Stock Only
          </span>
        </button>
      </div>

      {/* Active Filters Summary (Optional cleanup) */}
      {(sortBy !== 'featured' || inStockOnly || priceRange[0] > 0 || priceRange[1] < maxPrice) && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => {
            setSortBy('featured');
            setInStockOnly(false);
            setPriceRange([0, maxPrice]);
          }}
          className="w-full py-2 border border-dashed border-slate-300 dark:border-white/20 rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-red-500 hover:border-red-500/50 transition-colors uppercase tracking-wider"
        >
          Clear All Filters
        </motion.button>
      )}
    </div>
  )
}
