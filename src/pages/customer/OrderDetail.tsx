import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  MapPin, 
  CreditCard, 
  Download,
  ArrowLeft,
  MessageCircle,
  X,
  Star
} from 'lucide-react';
import { useResponsive } from '@/hooks/useResponsive';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const [orderStatus, setOrderStatus] = useState('shipped');

  const order = {
    id: 'ORD-001',
    date: '2025-01-15',
    status: orderStatus,
    total: 349.98,
    subtotal: 299.98,
    shipping: 15.00,
    tax: 35.00,
    estimatedDelivery: '2025-01-20',
    trackingNumber: 'TRK123456789',
    products: [
      { 
        id: '1',
        name: 'Wireless Headphones', 
        price: 199.99, 
        quantity: 1,
        image: '/placeholder.svg',
        vendor: 'TechStore'
      },
      { 
        id: '2',
        name: 'Modern Watch', 
        price: 149.99, 
        quantity: 1,
        image: '/placeholder.svg',
        vendor: 'WatchCo'
      },
    ],
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 (555) 123-4567'
    },
    billingAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    paymentMethod: {
      type: 'Visa',
      last4: '4242',
      expiry: '12/25'
    }
  };

  const statusSteps = [
    { label: 'Order Placed', icon: Package, completed: true },
    { label: 'Order Confirmed', icon: CheckCircle, completed: true },
    { label: 'Shipped', icon: Truck, completed: orderStatus === 'shipped' || orderStatus === 'delivered' },
    { label: 'Delivered', icon: CheckCircle, completed: orderStatus === 'delivered' },
  ];

  const handleCancelOrder = () => {
    toast.success('Order cancelled successfully');
    navigate('/orders');
  };

  const handleDownloadInvoice = () => {
    toast.success('Invoice downloaded');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <Button
          variant="ghost"
          onClick={() => navigate('/orders')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Orders
        </Button>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Order {order.id}</h1>
            <p className="text-muted-foreground">Placed on {order.date}</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <Button variant="outline" onClick={handleDownloadInvoice}>
              <Download className="w-4 h-4 mr-2" />
              Invoice
            </Button>
            <Link to={`/orders/${id}/track`}>
              <Button variant="outline">
                <Truck className="w-4 h-4 mr-2" />
                Track Order
              </Button>
            </Link>
            {orderStatus === 'delivered' && (
              <Link to={`/orders/${id}/return`}>
                <Button variant="gradient">
                  Request Return
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Order Status Timeline */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="flex justify-between">
                {statusSteps.map((step, index) => (
                  <div key={step.label} className="flex flex-col items-center flex-1 relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                      step.completed ? 'bg-success text-white' : 'bg-muted'
                    }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <p className={`text-sm text-center ${step.completed ? 'font-semibold' : 'text-muted-foreground'}`}>
                      {step.label}
                    </p>
                    {index < statusSteps.length - 1 && (
                      <div className={`absolute top-6 left-1/2 h-0.5 w-full ${
                        step.completed && statusSteps[index + 1].completed ? 'bg-success' : 'bg-muted'
                      }`} style={{ zIndex: -1 }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {order.estimatedDelivery && (
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-semibold">{order.estimatedDelivery}</p>
              </div>
            )}
          </CardContent>
        </Card>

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
                    <div className="flex gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-muted-foreground">Sold by {product.vendor}</p>
                        <p className="text-sm text-muted-foreground">Qty: {product.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${product.price.toFixed(2)}</p>
                        {orderStatus === 'delivered' && (
                          <Button variant="outline" size="sm" className="mt-2">
                            <Star className="w-4 h-4 mr-1" />
                            Review
                          </Button>
                        )}
                      </div>
                    </div>
                    <Separator className="mt-4" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Shipping & Billing */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{order.shippingAddress.name}</p>
                  <p className="text-sm text-muted-foreground">{order.shippingAddress.address}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{order.shippingAddress.phone}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{order.paymentMethod.type}</p>
                  <p className="text-sm text-muted-foreground">•••• •••• •••• {order.paymentMethod.last4}</p>
                  <p className="text-sm text-muted-foreground">Expires {order.paymentMethod.expiry}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">${order.shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-semibold">${order.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg">${order.total.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Contact Seller
                </Button>
                {order.trackingNumber && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                    <p className="font-mono font-semibold">{order.trackingNumber}</p>
                  </div>
                )}
                {orderStatus !== 'delivered' && orderStatus !== 'cancelled' && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" className="w-full">
                        <X className="w-4 h-4 mr-2" />
                        Cancel Order
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Cancel this order?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. Your payment will be refunded within 5-7 business days.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep Order</AlertDialogCancel>
                        <AlertDialogAction onClick={handleCancelOrder} className="bg-destructive hover:bg-destructive/90">
                          Yes, Cancel Order
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      {isMobile && <BottomNav />}
    </div>
  );
};

export default OrderDetail;
