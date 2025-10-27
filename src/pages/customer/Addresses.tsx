import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2, MapPin, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress as apiDeleteAddress,
  setDefaultAddress as apiSetDefaultAddress,
  getStoredUser,
} from '@/Api/ApiService';
import { Address } from '@/types';

const Addresses = () => {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    customer: '',
    label: '',
    full_name: '',
    phone: '',
    street: '',
    street2: '',
    city: '',
    state: '',
    zip_code: '',
    country: '',
  });

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAddresses();
      setAddresses(data);
    } catch (err) {
      console.error('Error fetching addresses:', err);
      setError('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await apiDeleteAddress(id);
      setAddresses(addresses.filter(addr => addr.id !== id));
      toast({
        title: "Address deleted",
        description: "The address has been removed successfully.",
      });
    } catch (err) {
      console.error('Error deleting address:', err);
      toast({
        title: "Error",
        description: "Failed to delete address",
        variant: "destructive",
      });
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await apiSetDefaultAddress(id);
      setAddresses(addresses.map(addr => ({
        ...addr,
        isDefault: addr.id === id,
      })));
      toast({
        title: "Default address updated",
        description: "This address is now your default shipping address.",
      });
    } catch (err) {
      console.error('Error setting default address:', err);
      toast({
        title: "Error",
        description: "Failed to set default address",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // ensure payload contains `user` field expected by backend
      const stored = getStoredUser();
      const payload: any = { ...formData };
      if (stored && stored.id) {
        payload.user = stored.id;
      } else if (payload.customer) {
        // fallback if stored user not available
        payload.user = payload.customer;
      }
      // remove client-side `customer` key to avoid confusion
      delete payload.customer;

      if (editingAddress) {
        // Update existing address
        const updated = await updateAddress(editingAddress.id, payload);
        setAddresses(addresses.map(addr => addr.id === editingAddress.id ? updated : addr));
        toast({
          title: "Address updated",
          description: "Your address has been updated successfully.",
        });
      } else {
        // Create new address
        const newAddress = await createAddress(payload);
        setAddresses([...addresses, newAddress]);
        toast({
          title: "Address added",
          description: "Your new address has been saved.",
        });
      }
      setIsOpen(false);
      setEditingAddress(null);
      setFormData({
        customer: '',
        label: '',
        full_name: '',
        phone: '',
        street: '',
        street2: '',
        city: '',
        state: '',
        zip_code: '',
        country: '',
      });
    } catch (err) {
      console.error('Error saving address:', err);
      // if server returned validation errors, surface them in toast
      if ((err as any)?.data) {
        const data = (err as any).data;
        const messages: string[] = [];
        if (typeof data === 'object') {
          Object.entries(data).forEach(([k, v]) => {
            if (Array.isArray(v)) messages.push(`${k}: ${v.join(' ')}`);
            else messages.push(`${k}: ${String(v)}`);
          });
        }
        if (messages.length) {
          toast({
            title: 'Validation error',
            description: messages.join(' | '),
            variant: 'destructive',
          });
          return;
        }
      }
      toast({
        title: "Error",
        description: "Failed to save address",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      customer: address.customerId || '',
      label: address.label || '',
      full_name: address.full_name || '',
      phone: address.phone || '',
      street: address.street || '',
      street2: address.street2 || '',
      city: address.city || '',
      state: address.state || '',
      zip_code: address.zip_code || '',
      country: address.country || '',
    });
    setIsOpen(true);
  };

  const handleAddNew = () => {
    setEditingAddress(null);
    setFormData({
      customer: '',
      label: '',
      full_name: '',
      phone: '',
      street: '',
      street2: '',
      city: '',
      state: '',
      zip_code: '',
      country: '',
    });
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="container py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-primary">My Addresses</h1>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="gradient" className="gap-2" onClick={handleAddNew}>
                <Plus className="w-4 h-4" />
                Add New Address
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
              </DialogHeader>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="label">Label (Optional)</Label>
                  <Input
                    id="label"
                    placeholder="Home, Office, etc."
                    value={formData.label}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    placeholder="123 Main Street"
                    required
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="street2">Apartment, Suite, etc. (Optional)</Label>
                  <Input
                    id="street2"
                    placeholder="Apt 4B"
                    value={formData.street2}
                    onChange={(e) => setFormData({ ...formData, street2: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      placeholder="New York"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      placeholder="NY"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      placeholder="10001"
                      required
                      value={formData.zip_code}
                      onChange={(e) => setFormData({ ...formData, zip_code: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      placeholder="United States"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" variant="gradient">
                  {editingAddress ? 'Update Address' : 'Save Address'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <p className="text-muted-foreground">
          Manage your shipping and billing addresses.
        </p>
      </header>

      <main className="container pb-12">
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading addresses...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center space-y-4">
              <p className="text-destructive">{error}</p>
              <Button onClick={fetchAddresses}>Retry</Button>
            </div>
          </div>
        ) : addresses.length === 0 ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center space-y-4">
              <MapPin className="w-16 h-16 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">No addresses found. Add your first address!</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {addresses.map((address) => (
              <Card key={address.id} className="relative">
                {address.isDefault && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 text-xs font-medium text-accent">
                    <Star className="w-3 h-3 fill-current" />
                    Default
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {address.label || 'Address'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-semibold">{address.fullName}</p>
                    <p className="text-sm text-muted-foreground">{address.phone}</p>
                  </div>
                  <div className="text-sm">
                    <p>{address.street}</p>
                    {address.street2 && <p>{address.street2}</p>}
                    <p>{address.city}, {address.state} {address.zipCode}</p>
                    <p>{address.country}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      onClick={() => handleEdit(address)}
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(address.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </Button>
                    {!address.isDefault && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(address.id)}
                      >
                        Set as Default
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Addresses;
