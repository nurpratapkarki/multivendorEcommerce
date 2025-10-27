import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, X } from 'lucide-react';
import { ProductVariant, ProductVariantOption } from '@/types';
import { Checkbox } from '@/components/ui/checkbox';

interface ProductVariantManagerProps {
  variants: ProductVariant[];
  onChange: (variants: ProductVariant[]) => void;
}

export const ProductVariantManager = ({ variants, onChange }: ProductVariantManagerProps) => {
  const [expandedVariant, setExpandedVariant] = useState<string | null>(null);

  const addVariant = () => {
    const newVariant: ProductVariant = {
      id: `temp-${Date.now()}`,
      name: '',
      options: [],
      price_modifier: 0,
    };
    onChange([...variants, newVariant]);
    setExpandedVariant(newVariant.id);
  };

  const removeVariant = (variantId: string) => {
    onChange(variants.filter(v => v.id !== variantId));
    if (expandedVariant === variantId) {
      setExpandedVariant(null);
    }
  };

  const updateVariant = (variantId: string, updates: Partial<ProductVariant>) => {
    onChange(
      variants.map(v =>
        v.id === variantId ? { ...v, ...updates } : v
      )
    );
  };

  const addOption = (variantId: string) => {
    const variant = variants.find(v => v.id === variantId);
    if (!variant) return;

    const newOption: ProductVariantOption = {
      value: '',
      label: '',
      available: true,
      priceModifier: 0,
    };

    updateVariant(variantId, {
      options: [...variant.options, newOption],
    });
  };

  const removeOption = (variantId: string, optionIndex: number) => {
    const variant = variants.find(v => v.id === variantId);
    if (!variant) return;

    updateVariant(variantId, {
      options: variant.options.filter((_, i) => i !== optionIndex),
    });
  };

  const updateOption = (
    variantId: string,
    optionIndex: number,
    updates: Partial<ProductVariantOption>
  ) => {
    const variant = variants.find(v => v.id === variantId);
    if (!variant) return;

    updateVariant(variantId, {
      options: variant.options.map((opt, i) =>
        i === optionIndex ? { ...opt, ...updates } : opt
      ),
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Product Variants</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addVariant}>
            <Plus className="w-4 h-4 mr-2" />
            Add Variant
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Add variants like color, size, material, etc.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {variants.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No variants added yet.</p>
            <p className="text-sm">Click "Add Variant" to create product options.</p>
          </div>
        ) : (
          variants.map((variant) => (
            <Card key={variant.id} className="border-2">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Variant Type *</Label>
                      <Input
                        placeholder="e.g., Color, Size, Material"
                        value={variant.name}
                        onChange={(e) => updateVariant(variant.id, { name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Default Price Modifier ($)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={variant.price_modifier || 0}
                        onChange={(e) =>
                          updateVariant(variant.id, {
                            price_modifier: parseFloat(e.target.value) || 0,
                          })
                        }
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeVariant(variant.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-semibold">Options</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addOption(variant.id)}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add Option
                  </Button>
                </div>

                {variant.options.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No options added. Click "Add Option" to create choices.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {variant.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="flex-1 grid grid-cols-4 gap-2">
                          <div className="space-y-1">
                            <Label className="text-xs">Value *</Label>
                            <Input
                              placeholder="e.g., red, M"
                              value={option.value}
                              onChange={(e) =>
                                updateOption(variant.id, optionIndex, {
                                  value: e.target.value,
                                })
                              }
                              required
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Label *</Label>
                            <Input
                              placeholder="e.g., Red, Medium"
                              value={option.label}
                              onChange={(e) =>
                                updateOption(variant.id, optionIndex, {
                                  label: e.target.value,
                                })
                              }
                              required
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Price Modifier ($)</Label>
                            <Input
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              value={option.priceModifier || 0}
                              onChange={(e) =>
                                updateOption(variant.id, optionIndex, {
                                  priceModifier: parseFloat(e.target.value) || 0,
                                })
                              }
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Available</Label>
                            <div className="flex items-center h-8">
                              <Checkbox
                                checked={option.available}
                                onCheckedChange={(checked) =>
                                  updateOption(variant.id, optionIndex, {
                                    available: checked as boolean,
                                  })
                                }
                              />
                              <span className="ml-2 text-xs">
                                {option.available ? 'In Stock' : 'Out of Stock'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeOption(variant.id, optionIndex)}
                          className="text-destructive hover:text-destructive h-8 w-8"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
};

