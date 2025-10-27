import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { DollarSign, Users, Store, TrendingUp, ShoppingBag, Activity, Loader2 } from 'lucide-react';
import { getAdminStats, getUsers, getVendors } from '@/Api/ApiService';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalUsers: 0,
    totalVendors: 0,
    totalOrders: 0,
    activeUsers: 0,
    approvedVendors: 0,
    pendingVendors: 0,
    recentOrders: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Try to fetch from admin stats endpoint
      try {
        const statsData = await getAdminStats();
        setStats(statsData);
      } catch (err) {
        // Fallback: Calculate stats from individual endpoints
        const [users, vendors] = await Promise.all([
          getUsers(),
          getVendors(),
        ]);

        setStats({
          totalRevenue: 0, // Would need orders endpoint
          totalUsers: users.length,
          totalVendors: vendors.length,
          totalOrders: 0, // Would need orders endpoint
          activeUsers: users.filter(u => u.isActive).length,
          approvedVendors: vendors.filter(v => v.approvalStatus === 'approved').length,
          pendingVendors: vendors.filter(v => v.approvalStatus === 'pending').length,
          recentOrders: 0, // Would need orders endpoint
        });
      }
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      toast.error('Failed to load dashboard data', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      change: `${stats.activeUsers} active`,
      icon: Users,
      description: 'Registered users',
      color: 'text-primary'
    },
    {
      title: 'Total Vendors',
      value: stats.totalVendors.toLocaleString(),
      change: `${stats.approvedVendors} approved`,
      icon: Store,
      description: 'Vendors on platform',
      color: 'text-secondary'
    },
    {
      title: 'Pending Approvals',
      value: stats.pendingVendors.toLocaleString(),
      change: 'Requires action',
      icon: Activity,
      description: 'Vendor applications',
      color: 'text-warning'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      change: `${stats.recentOrders} recent`,
      icon: ShoppingBag,
      description: 'Platform orders',
      color: 'text-success'
    },
  ];

  const recentActivity = [
    { action: 'New vendor registration', vendor: 'TechGear Store', time: '5 minutes ago' },
    { action: 'Large order placed', vendor: 'Fashion Hub', time: '12 minutes ago' },
    { action: 'Vendor payout processed', vendor: 'Home Essentials', time: '1 hour ago' },
    { action: 'Product reported', vendor: 'Electronics Pro', time: '2 hours ago' },
    { action: 'New user registration', vendor: 'N/A', time: '3 hours ago' },
  ];

  if (loading) {
    return (
      <AdminLayout title="Dashboard" description="Platform overview and stats">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Dashboard" description="Platform overview and stats">
      <div className="min-h-screen bg-background">
        <header className="container py-6">
          <h1 className="text-3xl font-bold text-primary mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Platform analytics and system health overview
          </p>
        </header>

        <main className="container pb-12">
          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {statsCards.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className="text-sm font-medium text-muted-foreground">{stat.change}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* System Health & Recent Activity */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  System Health
                </CardTitle>
                <CardDescription>Current platform status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Response Time</span>
                  <span className="text-sm font-medium text-success">Fast (45ms)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database Performance</span>
                  <span className="text-sm font-medium text-success">Excellent</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Server Uptime</span>
                  <span className="text-sm font-medium text-success">99.9%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Payment Gateway</span>
                  <span className="text-sm font-medium text-success">Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Storage Usage</span>
                  <span className="text-sm font-medium text-warning">72%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.vendor}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
