import { useState, useEffect } from 'react';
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
import { getOrder, cancelOrder } from '@/Api/ApiService';
import { Order } from '@/types';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await getOrder(id);
        setOrder(data);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    if (!id) return;

    try {
      await cancelOrder(id);
      toast.success('Order cancelled successfully');
      navigate('/orders');
    } catch (err) {
      console.error('Error cancelling order:', err);
      toast.error('Failed to cancel order');
    }
  };

  const handleDownloadInvoice = () => {
    toast.success('Invoice downloaded');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="h-96 bg-muted animate-pulse rounded-lg" />
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-4">{error || 'Order not found'}</p>
            <Button onClick={() => navigate('/orders')}>Back to Orders</Button>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  const statusSteps = [
    { label: 'Order Placed', icon: Package, completed: true },
    { label: 'Order Confirmed', icon: CheckCircle, completed: true },
    { label: 'Shipped', icon: Truck, completed: order.status === 'shipped' || order.status === 'delivered' },
    { label: 'Delivered', icon: CheckCircle, completed: order.status === 'delivered' },
  ];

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
            <h1 className="text-3xl font-bold mb-2">Order {order.order_number}</h1>
            <p className="text-muted-foreground">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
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
            {order.status === 'delivered' && (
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
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${step.completed ? 'bg-success text-white' : 'bg-muted'
                      }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <p className={`text-sm text-center ${step.completed ? 'font-semibold' : 'text-muted-foreground'}`}>
                      {step.label}
                    </p>
                    {index < statusSteps.length - 1 && (
                      <div className={`absolute top-6 left-1/2 h-0.5 w-full ${step.completed && statusSteps[index + 1].completed ? 'bg-success' : 'bg-muted'
                        }`} style={{ zIndex: -1 }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {order.estimated_delivery && (
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-semibold">{new Date(order.estimated_delivery).toLocaleDateString()}</p>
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
                {order.items.map((item) => (
                  <div key={item.id}>
                    <div className="flex gap-4">
                      <img
                        src={item.product_image}
                        alt={item.product_name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{item.product_name}</p>
                        <p className="text-sm text-muted-foreground">Sold by {order.vendor_name || 'Vendor'}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${Number(item.price).toFixed(2)}</p>
                        {order.status === 'delivered' && (
                          <Link to={`/products/${item.product}`}>
                            <Button variant="outline" size="sm" className="mt-2">
                              <Star className="w-4 h-4 mr-1" />
                              Review
                            </Button>
                          </Link>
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
                  <p className="font-semibold">{order.shipping_address?.full_name || 'N/A'}</p>
                  <p className="text-sm text-muted-foreground">{order.shipping_address?.street || ''}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.zip_code}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{order.shipping_address?.phone || ''}</p>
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
                  <p className="font-semibold">{order.payment_method}</p>
                  <p className="text-sm text-muted-foreground">Status: {order.payment_status}</p>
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
                  <span className="font-semibold">${Number(order.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">${Number(order.shipping).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-semibold">${Number(order.tax).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg">${Number(order.total).toFixed(2)}</span>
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
                {order.tracking_number && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                    <p className="font-mono font-semibold">{order.tracking_number}</p>
                  </div>
                )}
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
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
