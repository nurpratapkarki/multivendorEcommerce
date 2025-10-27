import { useState, useEffect } from 'react';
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
  Upload,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { getSystemSettings, updateSystemSettings } from '@/Api/ApiService';
import type { SystemSettings as SystemSettingsType } from '@/types';

const SystemSettings = () => {
  const [settings, setSettings] = useState<SystemSettingsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const data = await getSystemSettings();
      setSettings(data[0] || null);
    } catch (err: any) {
      console.error('Failed to fetch settings:', err);
      toast.error('Failed to load settings', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!settings || !settings.id) {
      toast.error('No settings to save');
      return;
    }

    try {
      setSaving(true);
      await updateSystemSettings(settings.id, settings);
      toast.success('Settings saved successfully!');
    } catch (err: any) {
      console.error('Failed to save settings:', err);
      toast.error('Failed to save settings', {
        description: err.message || 'Please try again',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateSetting = (key: string, value: any) => {
    setSettings(prev => {
      if (!prev) return prev;
      return { ...prev, [key]: value };
    });
  };

  const getSettingValue = (camelKey: string, snakeKey: string, defaultValue: any = '') => {
    if (!settings) return defaultValue;
    return (settings as any)[camelKey] ?? (settings as any)[snakeKey] ?? defaultValue;
  };

  // Helper to get values with both camelCase and snake_case support
  const getValue = (camelKey: keyof SystemSettingsType, snakeKey: string, defaultValue: any = '') => {
    if (!settings) return defaultValue;
    return settings[camelKey] ?? (settings as any)[snakeKey] ?? defaultValue;
  };

  if (loading) {
    return (
      <AdminLayout title="System Settings" description="Configure platform settings">
        <div className="min-h-screen bg-background p-6 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading settings...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!settings) {
    return (
      <AdminLayout title="System Settings" description="Configure platform settings">
        <div className="min-h-screen bg-background p-6 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">No settings found. Please contact administrator.</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="System Settings" description="Configure platform settings">
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">System Settings</h1>
              <p className="text-muted-foreground">Configure platform-wide settings and preferences</p>
            </div>
            <Button variant="gradient" onClick={handleSave} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save All Changes
                </>
              )}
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
                  <p className="text-sm text-muted-foreground">Basic site information and branding</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={getValue('siteName', 'site_name', '')}
                      onChange={(e) => handleUpdateSetting('site_name', e.target.value)}
                      placeholder="MarketHub"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Textarea
                      id="siteDescription"
                      value={getValue('siteDescription', 'site_description', '')}
                      onChange={(e) => handleUpdateSetting('site_description', e.target.value)}
                      rows={3}
                      placeholder="Your premier multi-vendor marketplace"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Contact Email</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        value={getValue('contactEmail', 'contact_email', '')}
                        onChange={(e) => handleUpdateSetting('contact_email', e.target.value)}
                        placeholder="support@markethub.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supportEmail">Support Email</Label>
                      <Input
                        id="supportEmail"
                        type="email"
                        value={getValue('supportEmail', 'support_email', '')}
                        onChange={(e) => handleUpdateSetting('support_email', e.target.value)}
                        placeholder="help@markethub.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={getValue('contactPhone', 'contact_phone', '')}
                      onChange={(e) => handleUpdateSetting('contact_phone', e.target.value)}
                      placeholder="+1-234-567-8900"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Input
                      id="currency"
                      value={getValue('currency', 'currency', 'USD')}
                      onChange={(e) => handleUpdateSetting('currency', e.target.value)}
                      placeholder="USD"
                    />
                    <p className="text-xs text-muted-foreground">Currency code (e.g., USD, EUR, GBP)</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="defaultCommission">Default Vendor Commission (%)</Label>
                    <Input
                      id="defaultCommission"
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      value={getValue('defaultCommission', 'default_commission', 10)}
                      onChange={(e) => handleUpdateSetting('default_commission', parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Platform commission percentage on vendor sales</p>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Maintenance Mode</p>
                      <p className="text-sm text-muted-foreground">Temporarily disable the site for maintenance</p>
                    </div>
                    <Switch
                      checked={getValue('maintenanceMode', 'maintenance_mode', false)}
                      onCheckedChange={(checked) => handleUpdateSetting('maintenance_mode', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Payment Settings */}
            <TabsContent value="payment" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Gateway Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">Configure payment processing providers</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Test Mode</p>
                      <p className="text-sm text-muted-foreground">Use test API keys for development</p>
                    </div>
                    <Switch
                      checked={getValue('testMode', 'payment_test_mode', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('payment_test_mode', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Stripe Configuration
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="stripePublicKey">Publishable Key</Label>
                      <Input
                        id="stripePublicKey"
                        value={getValue('stripePublicKey', 'stripe_public_key', '')}
                        onChange={(e) => handleUpdateSetting('stripe_public_key', e.target.value)}
                        placeholder="pk_test_..."
                      />
                      <p className="text-xs text-muted-foreground">Your Stripe publishable API key</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stripeSecretKey">Secret Key</Label>
                      <Input
                        id="stripeSecretKey"
                        type="password"
                        value={getValue('stripeSecretKey', 'stripe_secret_key', '')}
                        onChange={(e) => handleUpdateSetting('stripe_secret_key', e.target.value)}
                        placeholder="sk_test_..."
                      />
                      <p className="text-xs text-muted-foreground">Your Stripe secret API key (kept secure)</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      PayPal Configuration
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="paypalClientId">Client ID</Label>
                      <Input
                        id="paypalClientId"
                        value={getValue('paypalClientId', 'paypal_client_id', '')}
                        onChange={(e) => handleUpdateSetting('paypal_client_id', e.target.value)}
                        placeholder="AYSq3RDGsmBLJE-otTkBtM-jBRd1TCQwFf9RGfwddNXWz0uFU9ztymylOhRS"
                      />
                      <p className="text-xs text-muted-foreground">Your PayPal REST API Client ID</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paypalSecret">Secret</Label>
                      <Input
                        id="paypalSecret"
                        type="password"
                        value={getValue('paypalSecret', 'paypal_secret', '')}
                        onChange={(e) => handleUpdateSetting('paypal_secret', e.target.value)}
                        placeholder="EGnHDxD_qRPdaLdZz8iCr8N7_MzF-YHPTkjs6NKYQvQSBngp4PTTVWkPZRbL"
                      />
                      <p className="text-xs text-muted-foreground">Your PayPal REST API Secret (kept secure)</p>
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
                  <p className="text-sm text-muted-foreground">Configure default shipping rates and policies</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="defaultShippingRate">Default Shipping Rate ($)</Label>
                      <Input
                        id="defaultShippingRate"
                        type="number"
                        step="0.01"
                        min="0"
                        value={getValue('defaultShippingRate', 'default_shipping_rate', 9.99)}
                        onChange={(e) => handleUpdateSetting('default_shipping_rate', parseFloat(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground">Standard shipping cost for orders</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="freeShippingThreshold">Free Shipping Threshold ($)</Label>
                      <Input
                        id="freeShippingThreshold"
                        type="number"
                        step="0.01"
                        min="0"
                        value={getValue('freeShippingThreshold', 'free_shipping_threshold', 50)}
                        onChange={(e) => handleUpdateSetting('free_shipping_threshold', parseFloat(e.target.value) || 0)}
                      />
                      <p className="text-xs text-muted-foreground">Minimum order value for free shipping</p>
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
                  <p className="text-sm text-muted-foreground">Configure tax rates and policies</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      value={getValue('taxRate', 'tax_rate', 0)}
                      onChange={(e) => handleUpdateSetting('tax_rate', parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-xs text-muted-foreground">Default sales tax percentage applied to orders</p>
                  </div>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-900 dark:text-blue-100">
                      <strong>Note:</strong> For production, implement location-based tax calculation based on customer address and local tax regulations.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Email/SMTP Settings */}
            <TabsContent value="email" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Email/SMTP Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">Configure email server settings for sending notifications</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smtpHost">SMTP Host</Label>
                      <Input
                        id="smtpHost"
                        value={getValue('smtpHost', 'smtp_host', '')}
                        onChange={(e) => handleUpdateSetting('smtp_host', e.target.value)}
                        placeholder="smtp.gmail.com"
                      />
                      <p className="text-xs text-muted-foreground">Your email server hostname</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtpPort">SMTP Port</Label>
                      <Input
                        id="smtpPort"
                        type="number"
                        value={getValue('smtpPort', 'smtp_port', 587)}
                        onChange={(e) => handleUpdateSetting('smtp_port', parseInt(e.target.value) || 587)}
                        placeholder="587"
                      />
                      <p className="text-xs text-muted-foreground">Common ports: 587 (TLS), 465 (SSL), 25</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smtpUsername">SMTP Username</Label>
                      <Input
                        id="smtpUsername"
                        value={getValue('smtpUsername', 'smtp_username', '')}
                        onChange={(e) => handleUpdateSetting('smtp_username', e.target.value)}
                        placeholder="your-email@example.com"
                      />
                      <p className="text-xs text-muted-foreground">Email account username</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtpPassword">SMTP Password</Label>
                      <Input
                        id="smtpPassword"
                        type="password"
                        value={getValue('smtpPassword', 'smtp_password', '')}
                        onChange={(e) => handleUpdateSetting('smtp_password', e.target.value)}
                        placeholder="••••••••"
                      />
                      <p className="text-xs text-muted-foreground">Email account password or app password</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Use TLS</p>
                      <p className="text-sm text-muted-foreground">Enable TLS encryption for email connections</p>
                    </div>
                    <Switch
                      checked={getValue('smtpUseTls', 'smtp_use_tls', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('smtp_use_tls', checked)}
                    />
                  </div>

                  <div className="p-4 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <p className="text-sm text-yellow-900 dark:text-yellow-100">
                      <strong>Gmail Users:</strong> Use an App Password instead of your regular password. Enable 2FA and generate an app password in your Google Account settings.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <p className="text-sm text-muted-foreground">Configure notification channels and preferences</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Enable browser push notifications for real-time updates</p>
                    </div>
                    <Switch
                      checked={getValue('pushNotifications', 'push_notifications_enabled', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('push_notifications_enabled', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Send email notifications for important events</p>
                    </div>
                    <Switch
                      checked={getValue('emailNotifications', 'email_notifications_enabled', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('email_notifications_enabled', checked)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="smsGateway">SMS Gateway</Label>
                    <Input
                      id="smsGateway"
                      value={getValue('smsGateway', 'sms_gateway', '')}
                      onChange={(e) => handleUpdateSetting('sms_gateway', e.target.value)}
                      placeholder="twilio, nexmo, aws-sns"
                    />
                    <p className="text-xs text-muted-foreground">SMS service provider (optional)</p>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-900 dark:text-blue-100">
                      <strong>Notification Types:</strong> Order confirmations, shipping updates, vendor approvals, low stock alerts, and customer messages.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* SEO Settings */}
            <TabsContent value="seo" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>SEO Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">Optimize your site for search engines</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="metaTitle">Meta Title</Label>
                    <Input
                      id="metaTitle"
                      value={getValue('metaTitle', 'meta_title', '')}
                      onChange={(e) => handleUpdateSetting('meta_title', e.target.value)}
                      placeholder="MarketHub - Multi-Vendor Marketplace"
                      maxLength={60}
                    />
                    <p className="text-xs text-muted-foreground">Recommended: 50-60 characters</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="metaDescription">Meta Description</Label>
                    <Textarea
                      id="metaDescription"
                      value={getValue('metaDescription', 'meta_description', '')}
                      onChange={(e) => handleUpdateSetting('meta_description', e.target.value)}
                      placeholder="Shop from multiple vendors in one place. Find the best deals on electronics, fashion, home goods, and more."
                      rows={3}
                      maxLength={160}
                    />
                    <p className="text-xs text-muted-foreground">Recommended: 150-160 characters</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="metaKeywords">Meta Keywords</Label>
                    <Input
                      id="metaKeywords"
                      value={getValue('metaKeywords', 'meta_keywords', '')}
                      onChange={(e) => handleUpdateSetting('meta_keywords', e.target.value)}
                      placeholder="marketplace, ecommerce, online shopping, multi-vendor"
                    />
                    <p className="text-xs text-muted-foreground">Comma-separated keywords (optional, less important for modern SEO)</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="googleAnalyticsId">Google Analytics ID</Label>
                    <Input
                      id="googleAnalyticsId"
                      value={getValue('googleAnalyticsId', 'google_analytics_id', '')}
                      onChange={(e) => handleUpdateSetting('google_analytics_id', e.target.value)}
                      placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
                    />
                    <p className="text-xs text-muted-foreground">Your Google Analytics tracking ID</p>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-sm text-green-900 dark:text-green-100">
                      <strong>SEO Tips:</strong> Use unique, descriptive titles and descriptions. Include relevant keywords naturally. Keep titles under 60 characters and descriptions under 160 characters.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <p className="text-sm text-muted-foreground">Configure security and protection features</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">SSL Enforcement</p>
                      <p className="text-sm text-muted-foreground">Force HTTPS connections for all traffic</p>
                    </div>
                    <Switch
                      checked={getValue('sslEnforced', 'ssl_enforced', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('ssl_enforced', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-semibold">Rate Limiting</p>
                      <p className="text-sm text-muted-foreground">Protect against brute force and DDoS attacks</p>
                    </div>
                    <Switch
                      checked={getValue('rateLimiting', 'rate_limiting_enabled', true)}
                      onCheckedChange={(checked) => handleUpdateSetting('rate_limiting_enabled', checked)}
                    />
                  </div>

                  <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-900 dark:text-red-100">
                      <strong>Security Recommendations:</strong>
                    </p>
                    <ul className="list-disc list-inside text-sm text-red-900 dark:text-red-100 mt-2 space-y-1">
                      <li>Always enable SSL/HTTPS in production</li>
                      <li>Keep rate limiting enabled to prevent abuse</li>
                      <li>Use strong, unique API keys for payment gateways</li>
                      <li>Regularly update dependencies and security patches</li>
                      <li>Enable two-factor authentication for admin accounts</li>
                    </ul>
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
