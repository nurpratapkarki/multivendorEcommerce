import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, User, Mail, ShoppingBag, Eye, AlertCircle, Loader2 } from 'lucide-react';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { getUsers } from '@/Api/ApiService';
import type { BaseUser } from '@/types';
import { toast } from 'sonner';

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [customers, setCustomers] = useState<BaseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError(null);
      const users = await getUsers({ role: 'customer' });
      setCustomers(users);
    } catch (err: any) {
      console.error('Failed to fetch customers:', err);
      setError(err.message || 'Failed to load customers');
      toast.error('Failed to load customers', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer => {
    const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
    const search = searchTerm.toLowerCase();
    return fullName.includes(search) || customer.email.toLowerCase().includes(search);
  });

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(c => c.isActive).length;
  const inactiveCustomers = customers.filter(c => !c.isActive).length;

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
                  Inactive Customers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-warning">{inactiveCustomers}</div>
                <p className="text-xs text-muted-foreground mt-1">Inactive accounts</p>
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
          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
              <p className="text-destructive">{error}</p>
              <Button onClick={fetchCustomers}>Retry</Button>
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
              <User className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground">No customers found</p>
            </div>
          ) : (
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
                            <h3 className="font-semibold">{customer.firstName} {customer.lastName}</h3>
                            <Badge variant={customer.isActive ? 'default' : 'secondary'}>
                              {customer.isActive ? 'active' : 'inactive'}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                            <Mail className="w-3 h-3" />
                            {customer.email}
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              Role: <strong>{customer.role}</strong>
                            </span>
                            <span className="text-muted-foreground">
                              Joined {new Date(customer.dateJoined).toLocaleDateString()}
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
          )}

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
