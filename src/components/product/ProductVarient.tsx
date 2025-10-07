import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Check } from 'lucide-react';

interface Variant {
  id: string;
  name: string;
  options: VariantOption[];
}

interface VariantOption {
  value: string;
  label: string;
  available: boolean;
  priceModifier?: number;
}



interface ProductVariantsProps {
  variants: Variant[];
  onVariantChange: (variantId: string, value: string) => void;
}

export const ProductVariants = ({ variants, onVariantChange }: ProductVariantsProps) => {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const handleSelect = (variantId: string, value: string) => {
    setSelectedVariants(prev => ({ ...prev, [variantId]: value }));
    onVariantChange(variantId, value);
  };

  return (
    <div className="space-y-6">
      {variants.map((variant) => (
        <div key={variant.id} className="space-y-3">
          <Label className="text-base font-semibold">
            {variant.name}: {selectedVariants[variant.id] || 'Select'}
          </Label>
          
          {variant.name === 'Color' ? (
            <div className="flex flex-wrap gap-3">
              {variant.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => option.available && handleSelect(variant.id, option.value)}
                  disabled={!option.available}
                  className={`relative w-12 h-12 rounded-full border-2 transition-all ${
                    selectedVariants[variant.id] === option.value
                      ? 'border-primary shadow-lg scale-110'
                      : 'border-muted hover:border-primary/50'
                  } ${!option.available ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                  style={{ backgroundColor: option.value.toLowerCase() }}
                  title={option.label}
                >
                  {selectedVariants[variant.id] === option.value && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check className="w-6 h-6 text-white drop-shadow-lg" />
                    </div>
                  )}
                  {!option.available && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-px h-full bg-destructive rotate-45" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {variant.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => option.available && handleSelect(variant.id, option.value)}
                  disabled={!option.available}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                    selectedVariants[variant.id] === option.value
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted hover:border-primary/50'
                  } ${!option.available ? 'opacity-30 cursor-not-allowed line-through' : 'cursor-pointer'}`}
                >
                  {option.label}
                  {option.priceModifier && option.priceModifier !== 0 && (
                    <span className="ml-1 text-sm">
                      ({option.priceModifier > 0 ? '+' : ''}${option.priceModifier.toFixed(2)})
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {!selectedVariants[variant.id] && (
            <p className="text-sm text-muted-foreground">Please select {variant.name.toLowerCase()}</p>
          )}
        </div>
      ))}
    </div>
  );
};
