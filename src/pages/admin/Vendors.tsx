import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Store, CheckCircle, XCircle, Eye, Loader2, X, FileText, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { getVendors, postReq } from '@/Api/ApiService';
import type { Vendor } from '@/types';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { sendVendorApprovalNotification, sendVendorRejectionNotification } from '@/services/notificationService';

const Vendors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getVendors();
      setVendors(data);
    } catch (err: any) {
      console.error('Failed to fetch vendors:', err);
      setError(err.message || 'Failed to load vendors');
      toast.error('Failed to load vendors', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (vendorId: string, businessName: string) => {
    try {
      await postReq(`vendors/${vendorId}/approve`, {});

      // Find vendor to get email
      const vendor = vendors.find(v => v.id === vendorId);
      if (vendor?.user?.email) {
        try {
          await sendVendorApprovalNotification(
            vendor.user.email,
            `${vendor.user.firstName} ${vendor.user.lastName}`,
            businessName
          );
          toast.success('Approval email sent', {
            description: `Notification sent to ${vendor.user.email}`,
          });
        } catch (emailErr) {
          console.error('Failed to send approval email:', emailErr);
          // Don't fail the approval if email fails
        }
      }

      setVendors(vendors.map(v =>
        v.id === vendorId ? { ...v, approvalStatus: 'approved' } : v
      ));
      toast.success('Vendor approved', {
        description: `${businessName} has been approved and can now sell on the platform.`,
      });
    } catch (err: any) {
      toast.error('Failed to approve vendor', {
        description: err.message || 'Please try again',
      });
    }
  };

  const handleReject = async (vendorId: string, businessName: string) => {
    try {
      await postReq(`vendors/${vendorId}/reject`, { reason: rejectionReason });

      // Find vendor to get email
      const vendor = vendors.find(v => v.id === vendorId);
      if (vendor?.user?.email) {
        try {
          await sendVendorRejectionNotification(
            vendor.user.email,
            `${vendor.user.firstName} ${vendor.user.lastName}`,
            businessName,
            rejectionReason
          );
          toast.success('Rejection email sent', {
            description: `Notification sent to ${vendor.user.email}`,
          });
        } catch (emailErr) {
          console.error('Failed to send rejection email:', emailErr);
          // Don't fail the rejection if email fails
        }
      }

      setVendors(vendors.map(v =>
        v.id === vendorId ? { ...v, approvalStatus: 'rejected' } : v
      ));
      toast.error('Vendor rejected', {
        description: `${businessName}'s application has been rejected.`,
      });
      setShowDetailModal(false);
      setRejectionReason('');
    } catch (err: any) {
      toast.error('Failed to reject vendor', {
        description: err.message || 'Please try again',
      });
    }
  };

  const handleViewDetails = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setShowDetailModal(true);
  };

  const handleApproveFromModal = () => {
    if (selectedVendor) {
      handleApprove(selectedVendor.id, selectedVendor.businessName);
      setShowDetailModal(false);
    }
  };

  const handleRejectFromModal = () => {
    if (selectedVendor) {
      handleReject(selectedVendor.id, selectedVendor.businessName);
    }
  };

  const filteredVendors = vendors.filter(vendor =>
    (vendor.businessName || vendor.business_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingCount = vendors.filter(v => v.approvalStatus === 'pending').length;
  const approvedCount = vendors.filter(v => v.approvalStatus === 'approved').length;
  const rejectedCount = vendors.filter(v => v.approvalStatus === 'rejected').length;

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
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <p className="text-destructive">{error}</p>
          <Button onClick={fetchVendors}>Retry</Button>
        </div>
      ) : filteredVendors.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <Store className="w-16 h-16 text-muted-foreground" />
          <p className="text-muted-foreground">No vendors found</p>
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
                        <h3 className="font-semibold text-foreground">{vendor.businessName}</h3>
                        <Badge variant={
                          vendor.approvalStatus === 'approved' ? 'default' :
                            vendor.approvalStatus === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {vendor.approvalStatus}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{vendor.user?.email || 'No email'}</p>
                      <div className="flex gap-4 mt-2 text-sm">
                        <span className="text-muted-foreground">
                          <strong className="text-foreground">{vendor.businessType}</strong>
                        </span>
                        <span className="text-muted-foreground">
                          Joined {new Date(vendor.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2" onClick={() => handleViewDetails(vendor)}>
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    {vendor.approvalStatus === 'pending' && (
                      <>
                        <Button
                          variant="default"
                          size="sm"
                          className="gap-2"
                          onClick={() => handleApprove(vendor.id, vendor.businessName)}
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleReject(vendor.id, vendor.businessName)}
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

      {/* Vendor Detail Modal */}
      {showDetailModal && selectedVendor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
              <CardTitle>Vendor Details</CardTitle>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Vendor Info */}
              <div>
                <h3 className="font-semibold mb-3">Business Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Business Name</p>
                    <p className="font-medium">{selectedVendor.businessName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Business Type</p>
                    <p className="font-medium">{selectedVendor.businessType}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Owner Email</p>
                    <p className="font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {selectedVendor.user?.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <Badge variant={
                      selectedVendor.approvalStatus === 'approved' ? 'default' :
                        selectedVendor.approvalStatus === 'pending' ? 'secondary' : 'destructive'
                    }>
                      {selectedVendor.approvalStatus}
                    </Badge>
                  </div>
                </div>
                {selectedVendor.description && (
                  <div className="mt-4">
                    <p className="text-muted-foreground text-sm">Description</p>
                    <p className="text-sm">{selectedVendor.description}</p>
                  </div>
                )}
              </div>

              {/* Documents Section */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Uploaded Documents
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">Documents submitted for verification:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Business License - Pending Review</li>
                    <li>Tax ID - Pending Review</li>
                    <li>Identity Proof - Pending Review</li>
                  </ul>
                  <p className="text-xs text-warning mt-2">Note: Document review interface will be available in the next update.</p>
                </div>
              </div>

              {/* Rejection Reason (if applicable) */}
              {selectedVendor.approvalStatus === 'pending' && (
                <div>
                  <h3 className="font-semibold mb-3">Rejection Reason (if rejecting)</h3>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter reason for rejection (optional)"
                    className="w-full p-2 border border-border rounded-lg text-sm"
                    rows={3}
                  />
                </div>
              )}

              {/* Action Buttons */}
              {selectedVendor.approvalStatus === 'pending' && (
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    variant="default"
                    onClick={handleApproveFromModal}
                    className="flex-1 gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve Vendor
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleRejectFromModal}
                    className="flex-1 gap-2 text-destructive hover:text-destructive"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject Application
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  );
};

export default Vendors;
