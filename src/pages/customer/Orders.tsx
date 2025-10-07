import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Package, Truck, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Orders = () => {
  const { isMobile } = useResponsive();

  const orders = [
    {
      id: 'ORD-001',
      date: '2025-01-15',
      status: 'delivered',
      total: 349.98,
      items: 2,
      products: [
        { name: 'Wireless Headphones', price: 199.99, quantity: 1 },
        { name: 'Modern Watch', price: 149.99, quantity: 1 },
      ],
    },
    {
      id: 'ORD-002',
      date: '2025-01-12',
      status: 'shipped',
      total: 149.99,
      items: 1,
      products: [
        { name: 'Designer Sunglasses', price: 129.99, quantity: 1 },
      ],
    },
    {
      id: 'ORD-003',
      date: '2025-01-08',
      status: 'processing',
      total: 289.97,
      items: 3,
      products: [
        { name: 'Smart Fitness Tracker', price: 89.99, quantity: 1 },
        { name: 'Running Sneakers', price: 99.99, quantity: 1 },
        { name: 'Wireless Keyboard', price: 99.99, quantity: 1 },
      ],
    },
  ];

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

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-lg p-6">
              {/* Order Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 pb-4 border-b border-border">
                <div>
                  <h3 className="text-lg font-bold mb-1">Order {order.id}</h3>
                  <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
                </div>
                <div className="flex items-center gap-3 mt-3 md:mt-0">
                  {getStatusIcon(order.status)}
                  <span className="font-semibold">{getStatusText(order.status)}</span>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3 mb-4">
                {order.products.map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {product.quantity}</p>
                    </div>
                    <p className="font-semibold">${product.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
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

        {orders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-20 h-20 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-6">Start shopping to see your orders here</p>
            <Link to="/products">
              <Button variant="gradient" size="lg">Browse Products</Button>
            </Link>
          </div>
        )}
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Orders;
