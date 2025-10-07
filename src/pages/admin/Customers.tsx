import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, User, Mail, ShoppingBag, Eye, AlertCircle } from 'lucide-react';
import { AdminLayout } from '@/components/Layout/AdminLayout';

interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  joinedDate: string;
  status: 'active' | 'inactive';
  loyaltyPoints: number;
}

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [customers] = useState<Customer[]>([
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      orders: 12,
      totalSpent: 2450,
      joinedDate: '2025-05-10',
      status: 'active',
      loyaltyPoints: 450,
    },
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob@example.com',
      orders: 8,
      totalSpent: 1890,
      joinedDate: '2025-06-15',
      status: 'active',
      loyaltyPoints: 320,
    },
    {
      id: '3',
      name: 'Carol Williams',
      email: 'carol@example.com',
      orders: 25,
      totalSpent: 5670,
      joinedDate: '2025-03-22',
      status: 'active',
      loyaltyPoints: 890,
    },
    {
      id: '4',
      name: 'David Brown',
      email: 'david@example.com',
      orders: 3,
      totalSpent: 450,
      joinedDate: '2025-08-05',
      status: 'inactive',
      loyaltyPoints: 50,
    },
  ]);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(c => c.status === 'active').length;
  const supportTickets = 2;

  return (
    <AdminLayout title="Customers" description="Manage platform customers">
      <div className="min-h-screen bg-background">
        <header className="container py-6">
          <h1 className="text-3xl font-bold text-primary mb-2">Customer Management</h1>
          <p className="text-muted-foreground mb-6">
            Manage customers, orders, and support tickets
          </p>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Customers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{totalCustomers.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Registered users</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Customers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">{activeCustomers}</div>
                <p className="text-xs text-muted-foreground mt-1">Recently active</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Support Tickets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-error">{supportTickets}</div>
                <p className="text-xs text-muted-foreground mt-1">Open requests</p>
              </CardContent>
            </Card>
          </div>
        </header>

        <main className="container pb-12">
          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="search"
                placeholder="Search customers..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Customers List */}
          <div className="space-y-4">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{customer.name}</h3>
                          <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                            {customer.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                          <Mail className="w-3 h-3" />
                          {customer.email}
                        </div>
                        <div className="flex gap-4 text-sm">
                          <span className="text-muted-foreground">
                            <ShoppingBag className="w-3 h-3 inline mr-1" />
                            <strong>{customer.orders}</strong> orders
                          </span>
                          <span className="text-muted-foreground">
                            <strong>${customer.totalSpent.toLocaleString()}</strong> spent
                          </span>
                          <span className="text-muted-foreground">
                            <strong>{customer.loyaltyPoints}</strong> points
                          </span>
                          <span className="text-muted-foreground">
                            Joined {new Date(customer.joinedDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Support Tickets Section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-error" />
                Open Support Tickets
              </CardTitle>
              <CardDescription>Recent customer support requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-3 border-b border-border">
                  <div className="w-2 h-2 rounded-full bg-error mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Order delivery issue</p>
                    <p className="text-xs text-muted-foreground">Alice Johnson - Order #12345</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">2 hours ago</span>
                </div>
                <div className="flex items-start gap-3 pb-3">
                  <div className="w-2 h-2 rounded-full bg-warning mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Product return request</p>
                    <p className="text-xs text-muted-foreground">Carol Williams - Order #12340</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">5 hours ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </AdminLayout>
  );
};

export default Customers;
