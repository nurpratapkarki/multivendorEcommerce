import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  Truck,
  CheckCircle,
  MapPin,
  ArrowLeft,
  Phone,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useResponsive } from '@/hooks/useResponsive';
import { getOrder } from '@/Api/ApiService';
import { Order } from '@/types';

// Patch: extend Order type locally for tracking fields
interface OrderWithTracking extends Order {
  tracking_events?: Array<{
    status?: string;
    timestamp?: string;
    location?: string;
    description?: string;
  }>;
  carrier?: string;
  carrier_tracking_url?: string;
}

const OrderTracking = () => {
  const { id } = useParams();
 
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const [order, setOrder] = useState<OrderWithTracking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Quick check for valid UUID (basic)
  const uuidRegex = /^[0-9a-fA-F-]{36}$/;
  if (id && !uuidRegex.test(id)) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <p className="text-destructive text-lg mb-2">Invalid order ID in URL: {id}</p>
            <Button onClick={() => navigate('/orders')}>Go to Orders</Button>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await getOrder(id);
        setOrder(data);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order tracking');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="flex justify-center items-center min-h-[300px]">
            <span className="text-muted-foreground">Loading order tracking...</span>
          </div>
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
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <p className="text-destructive text-lg mb-2">{error || 'Order not found'}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  // Timeline events from backend (order.tracking_events)
  const timeline = Array.isArray(order.tracking_events)
    ? order.tracking_events.map((event, idx, arr) => {
      let icon = Package;
      if (event.status?.toLowerCase().includes('ship')) icon = Truck;
      if (event.status?.toLowerCase().includes('deliver')) icon = CheckCircle;
      if (event.status?.toLowerCase().includes('confirm')) icon = CheckCircle;
      return {
        status: event.status || '',
        timestamp: event.timestamp || '',
        location: event.location || '',
        description: event.description || '',
        icon,
        completed: idx < arr.length - 1 || order.status === 'delivered',
        current: idx === arr.length - 1 && order.status !== 'delivered',
      };
    })
    : [];

  // Fallback if no timeline
  if (timeline.length === 0) {
    timeline.push({
      status: 'Order Placed',
      timestamp: order.created_at,
      location: order.shipping_address?.city || '',
      description: 'Your order has been placed',
      icon: Package,
      completed: order.status !== 'pending',
      current: order.status === 'pending',
    });
  }

  // Fix: dynamic icon rendering for current status
  let CurrentStatusIcon = Package;
  if (timeline.length > 0) {
    CurrentStatusIcon = timeline[timeline.length - 1].icon;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <Button
          variant="ghost"
          onClick={() => navigate(`/orders/`)}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Order Details
        </Button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
          <p className="text-muted-foreground">Order #{order.order_number}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Current Status */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <CurrentStatusIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-1">{order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : ''}</h2>
                    <p className="text-muted-foreground mb-3">
                      {order.status === 'delivered' ? 'Your package has been delivered!' : 'Your package is on its way!'}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>Estimated delivery: <strong>{order.estimated_delivery ? new Date(order.estimated_delivery).toLocaleDateString() : 'N/A'}</strong></span>
                    </div>
                  </div>
                  <Badge variant="default" className={order.status === 'delivered' ? 'bg-success' : 'bg-primary'}>
                    {order.status === 'delivered' ? 'Delivered' : 'Active'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Tracking History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {timeline.map((event, index) => (
                    <div key={index} className="relative">
                      {index < timeline.length - 1 && (
                        <div
                          className={`absolute left-5 top-12 w-0.5 h-full ${event.completed ? 'bg-success' : 'bg-muted'}`}
                        />
                      )}

                      <div className="flex gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${event.current
                          ? 'bg-gradient-primary text-white ring-4 ring-primary/20'
                          : event.completed
                            ? 'bg-success text-white'
                            : 'bg-muted text-muted-foreground'
                          }`}>
                          <event.icon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 pb-6">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-semibold ${event.current ? 'text-primary' : ''}`}>{event.status}</h3>
                            <span className="text-xs text-muted-foreground">{event.timestamp ? new Date(event.timestamp).toLocaleString() : ''}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{event.location}</p>
                          <p className="text-xs">{event.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Tracking Info */}
            <Card>
              <CardHeader>
                <CardTitle>Tracking Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                  <p className="font-mono font-semibold text-sm bg-muted p-2 rounded">
                    {order.tracking_number || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Carrier</p>
                  <p className="font-semibold">{order.carrier || 'N/A'}</p>
                </div>
                {order.carrier_tracking_url && (
                  <div>
                    <a href={order.carrier_tracking_url} target="_blank" rel="noopener noreferrer" className="text-primary underline text-sm">
                      Track on Carrier Website
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                {order.shipping_address ? (
                  <div>
                    <p className="font-semibold">{order.shipping_address.full_name || order.shipping_address.name || ''}</p>
                    <p className="text-sm">{order.shipping_address.street}{order.shipping_address.street2 ? `, ${order.shipping_address.street2}` : ''}</p>
                    <p className="text-sm">{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip_code}</p>
                    <p className="text-sm">{order.shipping_address.country}</p>
                    {order.shipping_address.phone && (
                      <div className="flex items-center gap-2 mt-1">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{order.shipping_address.phone}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No address info</p>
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

export default OrderTracking;
