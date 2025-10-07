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

const OrderTracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();

  const trackingData = {
    orderId: 'ORD-001',
    trackingNumber: 'TRK123456789',
    courier: 'FastShip Express',
    courierPhone: '+1 (800) 555-1234',
    estimatedDelivery: '2025-01-20',
    currentStatus: 'Out for Delivery',
    timeline: [
      {
        status: 'Order Placed',
        timestamp: '2025-01-15 10:30 AM',
        location: 'New York, NY',
        icon: Package,
        completed: true,
        description: 'Your order has been placed successfully'
      },
      {
        status: 'Order Confirmed',
        timestamp: '2025-01-15 11:45 AM',
        location: 'New York, NY',
        icon: CheckCircle,
        completed: true,
        description: 'Seller has confirmed your order'
      },
      {
        status: 'Packed',
        timestamp: '2025-01-16 09:00 AM',
        location: 'New York, NY',
        icon: Package,
        completed: true,
        description: 'Your order has been packed'
      },
      {
        status: 'Shipped',
        timestamp: '2025-01-16 02:30 PM',
        location: 'New York, NY Distribution Center',
        icon: Truck,
        completed: true,
        description: 'Package picked up by courier'
      },
      {
        status: 'In Transit',
        timestamp: '2025-01-17 08:15 AM',
        location: 'Philadelphia, PA Hub',
        icon: Truck,
        completed: true,
        description: 'Package in transit'
      },
      {
        status: 'Out for Delivery',
        timestamp: '2025-01-18 07:00 AM',
        location: 'Local Delivery Center',
        icon: Truck,
        completed: true,
        description: 'Package is out for delivery',
        current: true
      },
      {
        status: 'Delivered',
        timestamp: '',
        location: '',
        icon: CheckCircle,
        completed: false,
        description: 'Estimated delivery by end of day'
      },
    ],
    deliveryAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 (555) 123-4567'
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <Button
          variant="ghost"
          onClick={() => navigate(`/orders/${id}`)}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Order Details
        </Button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
          <p className="text-muted-foreground">Order #{trackingData.orderId}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Current Status */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-1">{trackingData.currentStatus}</h2>
                    <p className="text-muted-foreground mb-3">
                      Your package is on its way!
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>Estimated delivery: <strong>{trackingData.estimatedDelivery}</strong></span>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-success">Active</Badge>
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
                  {trackingData.timeline.map((event, index) => (
                    <div key={index} className="relative">
                      {index < trackingData.timeline.length - 1 && (
                        <div 
                          className={`absolute left-5 top-12 w-0.5 h-full ${
                            event.completed ? 'bg-success' : 'bg-muted'
                          }`}
                        />
                      )}
                      
                      <div className="flex gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          event.current 
                            ? 'bg-gradient-primary text-white ring-4 ring-primary/20' 
                            : event.completed 
                              ? 'bg-success text-white' 
                              : 'bg-muted text-muted-foreground'
                        }`}>
                          <event.icon className="w-5 h-5" />
                        </div>
                        
                        <div className="flex-1 pb-6">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-semibold ${event.current ? 'text-primary' : ''}`}>
                              {event.status}
                            </h3>
                            {event.timestamp && (
                              <span className="text-sm text-muted-foreground">
                                {event.timestamp}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {event.description}
                          </p>
                          {event.location && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {event.location}
                            </div>
                          )}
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
                    {trackingData.trackingNumber}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Courier</p>
                  <p className="font-semibold">{trackingData.courier}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                  <p className="font-semibold">{trackingData.estimatedDelivery}</p>
                </div>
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
                <p className="font-semibold">{trackingData.deliveryAddress.name}</p>
                <p className="text-sm text-muted-foreground">{trackingData.deliveryAddress.address}</p>
                <p className="text-sm text-muted-foreground">
                  {trackingData.deliveryAddress.city}, {trackingData.deliveryAddress.state} {trackingData.deliveryAddress.zipCode}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{trackingData.deliveryAddress.phone}</p>
              </CardContent>
            </Card>

            {/* Contact Courier */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Courier
                </Button>
                <div className="p-3 bg-muted rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div className="text-xs text-muted-foreground">
                    <p className="font-semibold mb-1">Delivery Instructions</p>
                    <p>Please leave package at front door if not home</p>
                  </div>
                </div>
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
