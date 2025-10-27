import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Save, X, Upload, Image as ImageIcon } from 'lucide-react';
import { VendorLayout } from '@/components/Layout/VendorLayout';
import { getReq, patchReq, patchReqMultipart } from '@/Api/ApiService';
import type { Vendor } from '@/types';

const VendorSettings = () => {
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    business_name: '',
    business_type: '',
    description: '',
    business_email: '',
    business_phone: '',
    business_address: '',
    refund_policy: '',
    shipping_policy: '',
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);

  useEffect(() => {
    fetchVendorData();
  }, []);

  const fetchVendorData = async () => {
    try {
      setLoading(true);
      const data = await getReq('vendors/my_store');
      setVendor(data);
      setFormData({
        business_name: data.business_name || '',
        business_type: data.business_type || '',
        description: data.description || '',
        business_email: data.business_email || '',
        business_phone: data.business_phone || '',
        business_address: data.business_address_detail?.full_address || '',
        refund_policy: data.refund_policy || '',
        shipping_policy: data.shipping_policy || '',
      });
      if (data.store_logo) {
        setLogoPreview(data.store_logo);
      }
      if (data.store_banner) {
        setBannerPreview(data.store_banner);
      }
    } catch (error) {
      console.error('Error fetching vendor data:', error);
      toast.error('Failed to load vendor settings');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!vendor) return;

    try {
      setSaving(true);

      // If there are image files, use FormData
      if (logoFile || bannerFile) {
        const formDataToSend = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
          if (value) formDataToSend.append(key, value);
        });
        if (logoFile) formDataToSend.append('store_logo', logoFile);
        if (bannerFile) formDataToSend.append('store_banner', bannerFile);

        await patchReqMultipart(`vendors/${vendor.id}/`, formDataToSend);
      } else {
        // Otherwise use JSON
        await patchReq(`vendors/${vendor.id}/`, formData);
      }

      toast.success('Settings saved successfully!');
      await fetchVendorData(); // Refresh data
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (vendor) {
      setFormData({
        business_name: vendor.business_name || '',
        business_type: vendor.business_type || '',
        description: vendor.description || '',
        business_email: vendor.business_email || '',
        business_phone: vendor.business_phone || '',
        business_address: vendor.business_address_detail?.full_address || '',
        refund_policy: vendor.refund_policy || '',
        shipping_policy: vendor.shipping_policy || '',
      });
      setLogoFile(null);
      setBannerFile(null);
      setLogoPreview(vendor.store_logo || null);
      setBannerPreview(vendor.store_banner || null);
      toast.info('Changes discarded');
    }
  };

  if (loading) {
    return (
      <VendorLayout title="Store Settings" description="Manage your store information and preferences">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </VendorLayout>
    );
  }

  return (
    <VendorLayout
      title="Store Settings"
      description="Manage your store information and preferences"
      actions={
        <>
          <Button variant="outline" size="lg" className="gap-2" onClick={handleCancel} disabled={saving}>
            <X className="w-4 h-4" />
            Cancel
          </Button>
          <Button variant="gradient" size="lg" onClick={handleSave} className="gap-2" disabled={saving}>
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </>
      }
    >
      <div className="max-w-4xl">
        <Tabs defaultValue="store" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="store">Store Info</TabsTrigger>
            <TabsTrigger value="policies">Policies</TabsTrigger>
            <TabsTrigger value="branding">Branding</TabsTrigger>
          </TabsList>

          {/* Store Information Tab */}
          <TabsContent value="store" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Store Information</CardTitle>
                <CardDescription>Update your store's public information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    value={formData.business_name}
                    onChange={(e) => handleInputChange('business_name', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="businessType">Business Type</Label>
                  <Input
                    id="businessType"
                    value={formData.business_type}
                    onChange={(e) => handleInputChange('business_type', e.target.value)}
                    placeholder="e.g., Electronics, Fashion, Food"
                  />
                </div>

                <div>
                  <Label htmlFor="storeDescription">Store Description</Label>
                  <Textarea
                    id="storeDescription"
                    rows={4}
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Tell customers about your store..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessEmail">Business Email</Label>
                    <Input
                      id="businessEmail"
                      type="email"
                      value={formData.business_email}
                      onChange={(e) => handleInputChange('business_email', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="businessPhone">Business Phone</Label>
                    <Input
                      id="businessPhone"
                      type="tel"
                      value={formData.business_phone}
                      onChange={(e) => handleInputChange('business_phone', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="businessAddress">Business Address</Label>
                  <Textarea
                    id="businessAddress"
                    rows={3}
                    value={formData.business_address}
                    onChange={(e) => handleInputChange('business_address', e.target.value)}
                    placeholder="Full business address"
                  />
                </div>

                {vendor && (
                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Approval Status</p>
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${vendor.approval_status === 'approved' ? 'bg-success/10 text-success' :
                          vendor.approval_status === 'rejected' ? 'bg-destructive/10 text-destructive' :
                            'bg-warning/10 text-warning'
                          }`}>
                          {vendor.approval_status}
                        </span>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Commission Rate</p>
                        <p className="font-semibold">{Number(vendor.commission).toFixed(2)}%</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Policies Tab */}
          <TabsContent value="policies" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Store Policies</CardTitle>
                <CardDescription>Define your refund and shipping policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="refundPolicy">Refund Policy</Label>
                  <Textarea
                    id="refundPolicy"
                    rows={6}
                    value={formData.refund_policy}
                    onChange={(e) => handleInputChange('refund_policy', e.target.value)}
                    placeholder="Describe your refund policy (e.g., 30-day money-back guarantee, conditions for returns, etc.)"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    This will be displayed to customers on your store page
                  </p>
                </div>

                <div>
                  <Label htmlFor="shippingPolicy">Shipping Policy</Label>
                  <Textarea
                    id="shippingPolicy"
                    rows={6}
                    value={formData.shipping_policy}
                    onChange={(e) => handleInputChange('shipping_policy', e.target.value)}
                    placeholder="Describe your shipping policy (e.g., processing time, shipping methods, delivery timeframes, etc.)"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    This will be displayed to customers on your store page
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Branding Tab */}
          <TabsContent value="branding" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Store Branding</CardTitle>
                <CardDescription>Upload your store logo and banner</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Store Logo */}
                <div>
                  <Label>Store Logo</Label>
                  <div className="mt-2 flex items-center gap-4">
                    {logoPreview ? (
                      <div className="relative w-24 h-24 rounded-lg border-2 border-border overflow-hidden">
                        <img
                          src={logoPreview}
                          alt="Store logo"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden"
                        id="logo-upload"
                      />
                      <Label htmlFor="logo-upload" className="cursor-pointer">
                        <Button type="button" variant="outline" asChild>
                          <span>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Logo
                          </span>
                        </Button>
                      </Label>
                      <p className="text-xs text-muted-foreground mt-2">
                        Recommended: Square image, at least 200x200px
                      </p>
                    </div>
                  </div>
                </div>

                {/* Store Banner */}
                <div>
                  <Label>Store Banner</Label>
                  <div className="mt-2 space-y-4">
                    {bannerPreview ? (
                      <div className="relative w-full h-48 rounded-lg border-2 border-border overflow-hidden">
                        <img
                          src={bannerPreview}
                          alt="Store banner"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-48 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted">
                        <ImageIcon className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleBannerChange}
                        className="hidden"
                        id="banner-upload"
                      />
                      <Label htmlFor="banner-upload" className="cursor-pointer">
                        <Button type="button" variant="outline" asChild>
                          <span>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Banner
                          </span>
                        </Button>
                      </Label>
                      <p className="text-xs text-muted-foreground mt-2">
                        Recommended: Wide image, at least 1200x400px
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </VendorLayout>
  );
};

export default VendorSettings;
