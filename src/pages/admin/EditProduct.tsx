import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getProduct, updateProduct, getCategories, getVendors, getMediaUrl } from '@/Api/ApiService';
import type { Category, Vendor } from '@/types';
import { toast as sonnerToast } from 'sonner';

const EditProduct = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [images, setImages] = useState<{ file?: File; preview: string; isExisting?: boolean }[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingProduct, setFetchingProduct] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    comparePrice: '',
    stock: '',
    vendor: '',
    tags: '',
  });

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setFetchingProduct(true);
      const [categoriesData, vendorsData, productData] = await Promise.all([
        getCategories(),
        getVendors(),
        getProduct(id!),
      ]);

      setCategories(categoriesData);
      setVendors(vendorsData.filter(v => v.approvalStatus === 'approved' || v.approval_status === 'approved'));

      // Populate form with existing product data
      setFormData({
        name: productData.name || '',
        description: productData.description || '',
        category: productData.category?.id || '',
        price: productData.price?.toString() || '',
        comparePrice: productData.original_price?.toString() || productData.originalPrice?.toString() || '',
        stock: productData.stock?.toString() || productData.stockQuantity?.toString() || '0',
        vendor: productData.vendor?.id || '',
        tags: Array.isArray(productData.tags) ? productData.tags.join(', ') : '',
      });

      // Load existing images
      const existingImages: { file?: File; preview: string; isExisting?: boolean }[] = [];
      if (productData.image) {
        existingImages.push({
          preview: getMediaUrl(productData.image),
          isExisting: true,
        });
      }
      // Load additional product images from product_images array
      if (productData.product_images && Array.isArray(productData.product_images)) {
        productData.product_images.forEach((img: any) => {
          const imageUrl = typeof img === 'string' ? img : (img.image || img.imageUrl);
          if (imageUrl) {
            existingImages.push({
              preview: getMediaUrl(imageUrl),
              isExisting: true,
            });
          }
        });
      }
      setImages(existingImages);
    } catch (err: any) {
      console.error('Failed to fetch data:', err);
      sonnerToast.error('Failed to load product data', {
        description: err.message || 'Please try again later',
      });
      navigate('/admin/products');
    } finally {
      setFetchingProduct(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        isExisting: false,
      }));
      setImages([...images, ...newImages].slice(0, 5));
    }
  };

  const removeImage = (index: number) => {
    // Revoke the object URL to free memory (only for new uploads)
    if (!images[index].isExisting) {
      URL.revokeObjectURL(images[index].preview);
    }
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price || !formData.vendor) {
      sonnerToast.error('Please fill in all required fields');
      return;
    }

    if (images.length === 0) {
      sonnerToast.error('Please upload at least one product image');
      return;
    }

    try {
      setLoading(true);

      const productFormData = new FormData();
      productFormData.append('name', formData.name);
      productFormData.append('description', formData.description);
      productFormData.append('category', formData.category);
      productFormData.append('price', formData.price);
      productFormData.append('vendor', formData.vendor);
      productFormData.append('stock', formData.stock || '0');

      if (formData.comparePrice) {
        productFormData.append('original_price', formData.comparePrice);
      }

      if (formData.tags) {
        const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
        productFormData.append('tags', JSON.stringify(tagsArray));
      }

      // Add new images
      const newImages = images.filter(img => !img.isExisting && img.file);
      if (newImages.length > 0) {
        // First new image becomes the main product image
        productFormData.append('image', newImages[0].file!);

        // Additional new images go to product_images
        for (let i = 1; i < newImages.length; i++) {
          productFormData.append('product_images', newImages[i].file!);
        }
      }

      await updateProduct(id!, productFormData);

      toast({
        title: 'Product Updated',
        description: 'The product has been successfully updated.',
      });
      navigate('/admin/products');
    } catch (err: any) {
      console.error('Failed to update product:', err);
      sonnerToast.error('Failed to update product', {
        description: err.message || 'Please try again',
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetchingProduct) {
    return (
      <AdminLayout
        title="Edit Product"
        description="Loading product data..."
        breadcrumbs={[
          { label: 'Dashboard', path: '/admin/dashboard' },
          { label: 'Products', path: '/admin/products' },
          { label: 'Edit Product' },
        ]}
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Edit Product"
      description="Update product information"
      breadcrumbs={[
        { label: 'Dashboard', path: '/admin/dashboard' },
        { label: 'Products', path: '/admin/products' },
        { label: 'Edit Product' },
      ]}
      actions={
        <Button variant="outline" onClick={() => navigate('/admin/products')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>
      }
    >
      <form onSubmit={handleSubmit} className="max-w-4xl">
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Basic Information</h2>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed product description"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="vendor">Vendor *</Label>
                <Select
                  value={formData.vendor}
                  onValueChange={(value) => setFormData({ ...formData, vendor: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map((vendor) => (
                      <SelectItem key={vendor.id} value={vendor.id}>
                        {vendor.businessName || vendor.business_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Product Images</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-square">
                <img
                  src={image.preview}
                  alt={`Product ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={() => removeImage(index)}
                >
                  <X className="w-4 h-4" />
                </Button>
                {index === 0 && (
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-primary text-white text-xs rounded">
                    Primary
                  </div>
                )}
              </div>
            ))}

            {images.length < 5 && (
              <label className="aspect-square border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
                <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Upload up to 5 product images. First image will be the main product image.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Pricing & Inventory</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <Label htmlFor="comparePrice">Compare at Price</Label>
              <Input
                id="comparePrice"
                type="number"
                step="0.01"
                value={formData.comparePrice}
                onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                placeholder="0.00"
              />
            </div>

            <div>
              <Label htmlFor="stock">Stock Quantity *</Label>
              <Input
                id="stock"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="0"
                required
              />
            </div>

            <div>
              <Label htmlFor="tags">Tags (comma-separated)</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="e.g., electronics, smartphone, featured"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Separate tags with commas
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Updating Product...
              </>
            ) : (
              'Update Product'
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => navigate('/admin/products')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};

export default EditProduct;

