import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DollarSign,
  TrendingUp,
  Users,
  Package,
  ShoppingBag,
  Download,
  Calendar,
  BarChart3,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { getAdminReports } from '@/Api/ApiService';

const AdminReports = () => {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [loading, setLoading] = useState(true);
  const [salesData, setSalesData] = useState({
    totalSales: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    growth: 0,
    byVendor: [] as Array<{ vendor: string; sales: number; orders: number; commission: number }>,
    byCategory: [] as Array<{ category: string; sales: number; percentage: number }>,
  });

  useEffect(() => {
    fetchReports();
  }, [dateRange]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await getAdminReports({ range: dateRange });
      setSalesData(data);
    } catch (err: any) {
      console.error('Failed to fetch reports:', err);
      toast.error('Failed to load reports', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleExportReport = (format: string) => {
    toast.success(`Exporting report as ${format.toUpperCase()}...`);
  };

  return (
    <AdminLayout title="Reports" description="View and export platform reports">
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
              <p className="text-muted-foreground">Comprehensive platform insights and metrics</p>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0">
              <Button variant="outline" onClick={() => handleExportReport('csv')} disabled={loading}>
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={() => handleExportReport('pdf')} disabled={loading}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Date Range Selector */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="dateRange">Date Range</Label>
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                      <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                      <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                      <SelectItem value="this-month">This Month</SelectItem>
                      <SelectItem value="last-month">Last Month</SelectItem>
                      <SelectItem value="this-year">This Year</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {dateRange === 'custom' ? (
                  <>
                    <div className="flex-1">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input type="date" id="startDate" />
                    </div>
                    <div className="flex-1">
                      <Label htmlFor="endDate">End Date</Label>
                      <Input type="date" id="endDate" />
                    </div>
                  </>
                ) : null}
                <div className="flex items-end">
                  <Button variant="gradient" onClick={fetchReports}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
                <p className="text-muted-foreground">Loading reports...</p>
              </div>
            </div>
          )}

          {/* Key Metrics */}
          {!loading ? (
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Total Sales</p>
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-2xl font-bold">${salesData.totalSales.toLocaleString()}</p>
                  <p className="text-xs text-success mt-1">+{salesData.growth}% from last period</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-2xl font-bold">{salesData.totalOrders.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Completed orders</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Avg Order Value</p>
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-2xl font-bold">${salesData.averageOrderValue.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Growth</p>
                    <BarChart3 className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-2xl font-bold">+{salesData.growth}%</p>
                  <p className="text-xs text-success mt-1">Compared to last period</p>
                </CardContent>
              </Card>
            </div>
          ) : null}

          {/* Sales by Vendor */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Sales by Vendor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-3">Vendor</th>
                      <th className="text-right p-3">Sales</th>
                      <th className="text-right p-3">Orders</th>
                      <th className="text-right p-3">Commission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesData.byVendor.map((vendor, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="p-3 font-medium">{vendor.vendor}</td>
                        <td className="p-3 text-right">${vendor.sales.toLocaleString()}</td>
                        <td className="p-3 text-right">{vendor.orders}</td>
                        <td className="p-3 text-right text-success">${vendor.commission.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Sales by Category */}
          <Card>
            <CardHeader>
              <CardTitle>Sales by Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {salesData.byCategory.map((cat, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{cat.category}</span>
                    <span className="text-sm font-bold">${cat.sales.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-primary h-2 rounded-full"
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReports;
