import { useState, useEffect } from 'react';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Store, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import api, { AdminVendor } from '@/services';
import { AdminLayout } from '@/components/Layout/AdminLayout';


const Vendors = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [vendors, setVendors] = useState<AdminVendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const data = await api.admin.getVendors();
        setVendors(data);
      } catch (error) {
        console.error('Failed to fetch vendors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleApprove = async (vendorId: string, vendorName: string) => {
    try {
      await api.admin.approveVendor(vendorId);
      setVendors(vendors.map(v => 
        v.id === vendorId ? { ...v, status: 'approved' } : v
      ));
      toast({
        title: "Vendor approved",
        description: `${vendorName} has been approved and can now sell on the platform.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve vendor",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (vendorId: string, vendorName: string) => {
    try {
      await api.admin.rejectVendor(vendorId);
      setVendors(vendors.map(v => 
        v.id === vendorId ? { ...v, status: 'rejected' } : v
      ));
      toast({
        title: "Vendor rejected",
        description: `${vendorName}'s application has been rejected.`,
        variant: "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject vendor",
        variant: "destructive",
      });
    }
  };

  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingCount = vendors.filter(v => v.status === 'pending').length;
  const approvedCount = vendors.filter(v => v.status === 'approved').length;

  return (
    <AdminLayout
      title="Vendor Management"
      description="Manage vendors, approvals, and commissions"
      breadcrumbs={[
        { label: 'Admin', path: '/admin/dashboard' },
        { label: 'Vendors' },
      ]}
    >
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="shadow-custom-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Approvals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Vendors awaiting approval</p>
          </CardContent>
        </Card>
        <Card className="shadow-custom-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Vendors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{approvedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently selling</p>
          </CardContent>
        </Card>
        <Card className="shadow-custom-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Commission Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">10%</div>
            <p className="text-xs text-muted-foreground mt-1">Platform commission</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Search vendors..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Vendors List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="h-20 bg-muted animate-pulse rounded-lg" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
        {filteredVendors.map((vendor) => (
          <Card key={vendor.id} className="shadow-custom-sm hover:shadow-custom-md transition-smooth">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                    <Store className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{vendor.name}</h3>
                      <Badge variant={
                        vendor.status === 'approved' ? 'default' :
                        vendor.status === 'pending' ? 'secondary' : 'destructive'
                      }>
                        {vendor.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{vendor.email}</p>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">{vendor.products}</strong> products
                      </span>
                      <span className="text-muted-foreground">
                        <strong className="text-foreground">${vendor.sales.toLocaleString()}</strong> in sales
                      </span>
                      <span className="text-muted-foreground">
                        Joined {new Date(vendor.joinedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Eye className="w-4 h-4" />
                    View
                  </Button>
                  {vendor.status === 'pending' && (
                    <>
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="gap-2"
                        onClick={() => handleApprove(vendor.id, vendor.name)}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleReject(vendor.id, vendor.name)}
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      )}
    </AdminLayout>
  );
};

export default Vendors;
