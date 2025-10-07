
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Save, X } from 'lucide-react';
import { VendorLayout } from '@/components/Layout/VendorLayout';

const VendorSettings = () => {
  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <VendorLayout
      title="Store Settings"
      description="Manage your store information and preferences"
      actions={
        <>
          <Button variant="outline" size="lg" className="gap-2">
            <X className="w-4 h-4" />
            Cancel
          </Button>
          <Button variant="gradient" size="lg" onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </>
      }
    >
      <div className="max-w-4xl">
        <Tabs defaultValue="store" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="store">Store Info</TabsTrigger>
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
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
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" defaultValue="TechVendor" />
                </div>
                
                <div>
                  <Label htmlFor="storeDescription">Store Description</Label>
                  <Textarea
                    id="storeDescription"
                    rows={4}
                    defaultValue="We sell premium tech products with excellent customer service."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="storeEmail">Email</Label>
                    <Input id="storeEmail" type="email" defaultValue="vendor@techvendor.com" />
                  </div>
                  
                  <div>
                    <Label htmlFor="storePhone">Phone</Label>
                    <Input id="storePhone" type="tel" defaultValue="+1 234 567 8900" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Details Tab */}
          <TabsContent value="business" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Business Details</CardTitle>
                <CardDescription>Legal and tax information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input id="businessName" defaultValue="TechVendor LLC" />
                </div>
                
                <div>
                  <Label htmlFor="taxId">Tax ID / VAT Number</Label>
                  <Input id="taxId" defaultValue="12-3456789" />
                </div>

                <div>
                  <Label htmlFor="businessAddress">Business Address</Label>
                  <Textarea
                    id="businessAddress"
                    rows={3}
                    defaultValue="123 Tech Street, San Francisco, CA 94102"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shipping Settings Tab */}
          <TabsContent value="shipping" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Shipping Settings</CardTitle>
                <CardDescription>Manage shipping addresses and fees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="shippingFrom">Ship From Address</Label>
                  <Textarea
                    id="shippingFrom"
                    rows={3}
                    defaultValue="123 Tech Street, San Francisco, CA 94102"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="processingTime">Processing Time (days)</Label>
                    <Input id="processingTime" type="number" defaultValue="2" />
                  </div>
                  
                  <div>
                    <Label htmlFor="shippingFee">Default Shipping Fee ($)</Label>
                    <Input id="shippingFee" type="number" step="0.01" defaultValue="9.99" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Settings Tab */}
          <TabsContent value="payment" className="space-y-4">
            <Card className="shadow-custom-sm">
              <CardHeader>
                <CardTitle>Payment Settings</CardTitle>
                <CardDescription>Configure payment and payout information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="bankAccount">Bank Account</Label>
                  <Input id="bankAccount" defaultValue="****1234" />
                </div>
                
                <div>
                  <Label htmlFor="payoutSchedule">Payout Schedule</Label>
                  <Input id="payoutSchedule" defaultValue="Weekly" disabled />
                  <p className="text-xs text-muted-foreground mt-1">
                    Contact support to change your payout schedule
                  </p>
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
