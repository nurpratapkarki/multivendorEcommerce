import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Shield, Users, Settings as SettingsIcon, Mail, Loader2 } from 'lucide-react';
import { AdminLayout } from '@/components/Layout/AdminLayout';
import { getUsers } from '@/Api/ApiService';
import type { BaseUser } from '@/types';
import { toast } from 'sonner';

const AdminUserManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<BaseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users');
      toast.error('Failed to load users', {
        description: err.message || 'Please try again later',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(
    (user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const search = searchTerm.toLowerCase();
      return fullName.includes(search) || user.email.toLowerCase().includes(search);
    }
  );

  const roleColors = {
    customer: 'default',
    vendor: 'secondary',
    admin: 'destructive',
  } as const;

  if (loading) {
    return (
      <AdminLayout title="User Management" description="Manage platform users">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout title="User Management" description="Manage platform users">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <p className="text-destructive">{error}</p>
          <Button onClick={fetchUsers}>Retry</Button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="User Management" description="Manage platform users">
      <div className="min-h-screen bg-background">
        <header className="container py-6">
          <h1 className="text-3xl font-bold text-primary mb-2">User Management</h1>
          <p className="text-muted-foreground mb-6">
            Manage all users, roles, and permissions
          </p>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  {users.length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">
                  {users.filter((u) => u.isActive).length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Vendors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent">
                  {users.filter((u) => u.role === 'vendor').length}
                </div>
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
                placeholder="Search users..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Users List */}
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <Card key={user.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{user.firstName} {user.lastName}</h3>
                          <Badge variant={roleColors[user.role]}>
                            {user.role}
                          </Badge>
                          <Badge
                            variant={
                              user.isActive ? 'default' : 'destructive'
                            }
                          >
                            {user.isActive ? 'active' : 'inactive'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Joined {new Date(user.dateJoined).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <SettingsIcon className="w-4 h-4" />
                        Manage
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Shield className="w-4 h-4" />
                        Permissions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </AdminLayout>
  );
};

export default AdminUserManager;
