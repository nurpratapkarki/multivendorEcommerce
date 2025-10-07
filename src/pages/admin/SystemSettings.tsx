import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Settings,
  Globe,
  Mail,
  CreditCard,
  Truck,
  DollarSign,
  Shield,
  Bell,
  Search,
  Save,
  Upload
} from 'lucide-react';
import { toast } from 'sonner';
import { AdminLayout } from '@/components/Layout/AdminLayout';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'MarketHub',
    siteDescription: 'Your premier multi-vendor marketplace',
    contactEmail: 'support@markethub.com',
    supportEmail: 'help@markethub.com',
    stripePublicKey: 'pk_test_...',
    stripeSecretKey: '••••••••',
    paypalClientId: '••••••••',
    testMode: true,
    defaultShippingRate: 9.99,
    freeShippingThreshold: 50,
    taxRate: 8.5,
    smtpHost: 'smtp.example.com',
    smtpPort: 587,
    smtpUsername: 'noreply@markethub.com',
    smtpPassword: '••••••••',
    pushNotifications: true,
    emailNotifications: true,
    smsGateway: 'twilio',
    metaTitle: 'MarketHub - Multi-Vendor Marketplace',
    metaDescription: 'Discover amazing products from trusted vendors on MarketHub',
    metaKeywords: 'marketplace, shopping, vendors, products',
    googleAnalyticsId: 'UA-XXXXXXXXX-X',
    sslEnforced: true,
    rateLimiting: true,
    maintenanceMode: false,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  const handleUpdateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <AdminLayout title="System Settings" description="Configure platform settings">
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">System Settings</h1>
              <p className="text-muted-foreground">Configure platform-wide settings and preferences</p>
            </div>
            <Button variant="gradient" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save All Changes
            </Button>
          </div>

          <Tabs defaultValue="general" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
              <TabsTrigger value="general">
                <Settings className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">General</span>
              </TabsTrigger>
              <TabsTrigger value="payment">
                <CreditCard className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Payment</span>
              </TabsTrigger>
              <TabsTrigger value="shipping">
                <Truck className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Shipping</span>
              </TabsTrigger>
              <TabsTrigger value="tax">
                <DollarSign className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Tax</span>
              </TabsTrigger>
              <TabsTrigger value="email">
                <Mail className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Email</span>
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="seo">
                <Search className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">SEO</span>
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={settings.siteName}
                      onChange={(e) => handleUpdateSetting('siteName', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Textarea
                      id="siteDescription"
                      value={settings.siteDescription}
                      onChange={(e) => handleUpdateSetting('siteDescription', e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Contact Email</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        value={settings.contactEmail}
                        onChange={(e) => handleUpdateSetting('contactEmail', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supportEmail">Support Email</Label>
                      <Input
                        id="supportEmail"
                        type="email"
                        value={settings.supportEmail}
                        onChange={(e) => handleUpdateSetting('supportEmail', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Payment Settings */}
            <TabsContent value="payment" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Gateway Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Test Mode</p>
                      <p className="text-sm text-muted-foreground">Use test API keys for development</p>
                    </div>
                    <Switch
                      checked={settings.testMode}
                      onCheckedChange={(checked) => handleUpdateSetting('testMode', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Stripe</h3>
                    <div className="space-y-2">
                      <Label htmlFor="stripePublicKey">Publishable Key</Label>
                      <Input
                        id="stripePublicKey"
                        value={settings.stripePublicKey}
                        onChange={(e) => handleUpdateSetting('stripePublicKey', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stripeSecretKey">Secret Key</Label>
                      <Input
                        id="stripeSecretKey"
                        type="password"
                        value={settings.stripeSecretKey}
                        onChange={(e) => handleUpdateSetting('stripeSecretKey', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Shipping Settings */}
            <TabsContent value="shipping" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Shipping Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="defaultShippingRate">Default Shipping Rate ($)</Label>
                      <Input
                        id="defaultShippingRate"
                        type="number"
                        step="0.01"
                        value={settings.defaultShippingRate}
                        onChange={(e) => handleUpdateSetting('defaultShippingRate', parseFloat(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="freeShippingThreshold">Free Shipping Threshold ($)</Label>
                      <Input
                        id="freeShippingThreshold"
                        type="number"
                        step="0.01"
                        value={settings.freeShippingThreshold}
                        onChange={(e) => handleUpdateSetting('freeShippingThreshold', parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tax Settings */}
            <TabsContent value="tax" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tax Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={settings.taxRate}
                      onChange={(e) => handleUpdateSetting('taxRate', parseFloat(e.target.value))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs... */}
            <TabsContent value="email">
              <Card>
                <CardHeader>
                  <CardTitle>Email Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Email SMTP settings</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Enable browser push notifications</p>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => handleUpdateSetting('pushNotifications', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="seo">
              <Card>
                <CardHeader>
                  <CardTitle>SEO Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="metaTitle">Meta Title</Label>
                    <Input
                      id="metaTitle"
                      value={settings.metaTitle}
                      onChange={(e) => handleUpdateSetting('metaTitle', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">SSL Enforcement</p>
                      <p className="text-sm text-muted-foreground">Force HTTPS connections</p>
                    </div>
                    <Switch
                      checked={settings.sslEnforced}
                      onCheckedChange={(checked) => handleUpdateSetting('sslEnforced', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AdminLayout>
  );
};

export default SystemSettings;
