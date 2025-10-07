import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VendorSidebar } from '@/components/vendor/VendorSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Package, Printer, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { VendorLayout } from '@/components/Layout/VendorLayout';

const VendorOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orderStatus, setOrderStatus] = useState('packed');
  const [trackingNumber, setTrackingNumber] = useState('');

  const order = {
    id: 'ORD-001',
    date: '2025-01-15',
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      shippingAddress: '123 Main St, New York, NY 10001'
    },
    products: [
      { id: '1', name: 'Wireless Headphones', price: 199.99, quantity: 1, sku: 'WH-001' },
      { id: '2', name: 'Modern Watch', price: 149.99, quantity: 1, sku: 'MW-001' },
    ],
    subtotal: 349.98,
    tax: 35.00,
    total: 384.98
  };

  const handleUpdateStatus = () => {
    toast.success('Order status updated!');
  };

  const handlePrintLabel = () => {
    toast.info('Printing shipping label...');
  };

  const handlePrintInvoice = () => {
    toast.info('Printing invoice...');
  };

  return (
    <VendorLayout title="Order Detail" description="Order information and actions">
      <div className="flex min-h-screen bg-background">
        
        <main className="flex-1 p-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/vendor/orders')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Button>

          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Order {order.id}</h1>
              <p className="text-muted-foreground">Placed on {order.date}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handlePrintInvoice}>
                <Printer className="w-4 h-4 mr-2" />
                Invoice
              </Button>
              <Button variant="outline" onClick={handlePrintLabel}>
                <Printer className="w-4 h-4 mr-2" />
                Shipping Label
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {order.products.map((product) => (
                    <div key={product.id}>
                      <div className="flex justify-between">
                        <div>
                          <p className="font-semibold">{product.name}</p>
                          <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                          <p className="text-sm text-muted-foreground">Qty: {product.quantity}</p>
                        </div>
                        <p className="font-bold">${product.price.toFixed(2)}</p>
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}

                  <div className="space-y-2 pt-4">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold">${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span className="font-semibold">${order.tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg">
                      <span className="font-bold">Total</span>
                      <span className="font-bold">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-semibold">{order.customer.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold">{order.customer.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-semibold">{order.customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Shipping Address</p>
                    <p className="font-semibold">{order.customer.shippingAddress}</p>
                  </div>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact Customer
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Order Management */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Update Order Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="status">Order Status</Label>
                    <Select value={orderStatus} onValueChange={setOrderStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="packed">Packed</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {orderStatus === 'shipped' && (
                    <div className="space-y-2">
                      <Label htmlFor="tracking">Tracking Number</Label>
                      <Input
                        id="tracking"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        placeholder="Enter tracking number"
                      />
                    </div>
                  )}

                  <Button onClick={handleUpdateStatus} variant="gradient" className="w-full">
                    <Package className="w-4 h-4 mr-2" />
                    Update Status
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Internal Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Add notes about this order..."
                    rows={4}
                  />
                  <Button variant="outline" className="w-full">
                    Save Note
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </VendorLayout>
  );
};

export default VendorOrderDetail;
