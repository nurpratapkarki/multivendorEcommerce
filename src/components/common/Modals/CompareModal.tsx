import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Check } from 'lucide-react';
import { Product } from '@/types';

interface CompareModalProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
}

export const CompareModal = ({ products, isOpen, onClose, onRemove }: CompareModalProps) => {
  const attributes = [
    { label: 'Price', key: 'price', format: (val: any) => `$${val}` },
    { label: 'Rating', key: 'rating', format: (val: any) => `${val}/5` },
    { label: 'Category', key: 'category' },
    { label: 'Vendor', key: 'vendor', format: (val: any) => val?.name || 'N/A' },
    { label: 'Stock', key: 'inStock', format: (val: any) => val ? 'In Stock' : 'Out of Stock' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compare Products</DialogTitle>
        </DialogHeader>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 border-b border-border">Attribute</th>
                {products.map((product) => (
                  <th key={product.id} className="p-4 border-b border-border">
                    <div className="relative">
                      <button
                        onClick={() => onRemove(product.id)}
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center hover:bg-destructive/90 transition-smooth"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-32 h-32 object-cover rounded-lg mx-auto mb-2"
                      />
                      <p className="font-semibold text-sm">{product.name}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attributes.map((attr) => (
                <tr key={attr.key}>
                  <td className="p-4 border-b border-border font-medium">
                    {attr.label}
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="p-4 border-b border-border text-center">
                      {attr.format
                        ? attr.format(product[attr.key as keyof Product])
                        : product[attr.key as keyof Product]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4"></td>
                {products.map((product) => (
                  <td key={product.id} className="p-4 text-center">
                    <Button variant="gradient" className="w-full">
                      Add to Cart
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {products.length < 2 && (
          <div className="text-center text-muted-foreground py-8">
            Add at least 2 products to compare
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
