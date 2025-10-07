import { AdminLayout } from '@/components/Layout/AdminLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { DollarSign, Users, Store, TrendingUp, ShoppingBag, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$124,350',
      change: '+12.5%',
      icon: DollarSign,
      description: 'Platform revenue this month',
      color: 'text-accent'
    },
    {
      title: 'Active Users',
      value: '12,345',
      change: '+8.2%',
      icon: Users,
      description: 'Registered users',
      color: 'text-primary'
    },
    {
      title: 'Active Vendors',
      value: '432',
      change: '+15.3%',
      icon: Store,
      description: 'Vendors selling on platform',
      color: 'text-secondary'
    },
    {
      title: 'Total Orders',
      value: '8,945',
      change: '+23.1%',
      icon: ShoppingBag,
      description: 'Orders this month',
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
            {stats.map((stat) => (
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
                    <TrendingUp className="w-4 h-4 text-success mr-1" />
                    <span className="text-sm font-medium text-success">{stat.change}</span>
                    <span className="text-xs text-muted-foreground ml-1">vs last month</span>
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
