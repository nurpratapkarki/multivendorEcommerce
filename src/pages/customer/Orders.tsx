import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Package, Truck, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { getOrders } from '@/Api/ApiService';
import { Order } from '@/types';
import { useAuth } from '@/hooks/useAuth';

const Orders = () => {
  const { isMobile } = useResponsive();
  const { user } = useAuth(); // Get current user
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        // Use backend filtering for customer
        const data = await getOrders({ customer: user.id, ordering: '-created_at' });
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing': return <Package className="w-5 h-5 text-warning" />;
      case 'shipped': return <Truck className="w-5 h-5 text-info" />;
      case 'delivered': return <CheckCircle className="w-5 h-5 text-success" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <h1 className="text-3xl font-bold mb-6">My Orders</h1>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <h1 className="text-3xl font-bold mb-6">My Orders</h1>
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-24 h-24 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-4">No orders yet</p>
            <Link to="/products">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-card border border-border rounded-lg p-6">
                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 pb-4 border-b border-border">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Order {order.order_number}</h3>
                    <p className="text-sm text-muted-foreground">
                      Placed on {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 mt-3 md:mt-0">
                    {getStatusIcon(order.status)}
                    <span className="font-semibold">{getStatusText(order.status)}</span>
                  </div>
                </div>

                {/* Order Items */}
                {order.items && order.items.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.product_name}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">${Number(item.price).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Order Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-xl font-bold">${Number(order.total).toFixed(2)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="outline">View Details</Button>
                    </Link>
                    <Link to={`/orders/${order.id}/track`}>
                      <Button variant="default">Track Order</Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Orders;