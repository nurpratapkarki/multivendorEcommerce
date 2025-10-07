import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { ShoppingCart, Store, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { PasswordInput } from '@/components/ui/password-input';
import { Input } from '@/components/ui/input';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const Auth = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, Record<string, string>>>({
    customer: {},
    vendor: {},
    admin: {},
  });

  const handleLogin = async (
    e: React.FormEvent,
    role: 'customer' | 'vendor' | 'admin'
  ) => {
    e.preventDefault();
    setErrors({ ...errors, [role]: {} });

    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem(`${role}-email`) as HTMLInputElement).value;
    const password = (form.elements.namedItem(`${role}-password`) as HTMLInputElement).value;

    // Validate
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors({ ...errors, [role]: fieldErrors });
      return;
    }

    try {
      await login(email, password, role);
      toast.success('Welcome back!', {
        description: `Logged in as ${role}`,
      });
      if (role === 'vendor') {
        navigate('/vendor/dashboard');
      } else if (role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      toast.error('Invalid credentials', {
        description: 'Please check your email and password and try again.',
      });
      setErrors({
        ...errors,
        [role]: { email: 'Invalid email or password' },
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            MarketHub
          </span>
        </Link>

        <div className="bg-card border border-border rounded-lg p-6 shadow-custom-lg">
          <Tabs defaultValue="customer" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="customer">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Customer
              </TabsTrigger>
              <TabsTrigger value="vendor">
                <Store className="w-4 h-4 mr-2" />
                Vendor
              </TabsTrigger>
              <TabsTrigger value="admin">
                <Store className="w-4 h-4 mr-2" />
                Admin
              </TabsTrigger>
            </TabsList>

            {/* Customer Login */}
            <TabsContent value="customer">
              <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
              <p className="text-muted-foreground mb-6">Sign in to your customer account</p>

              <form onSubmit={(e) => handleLogin(e, 'customer')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-email">Email address</Label>
                  <Input
                    id="customer-email"
                    name="customer-email"
                    type="email"
                    placeholder="john@example.com"
                    className={errors.customer.email ? 'border-destructive' : ''}
                    autoComplete="email"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const form = e.currentTarget.form;
                        if (form) form.requestSubmit();
                      }
                    }}
                    required
                  />
                  {errors.customer.email && (
                    <p className="text-sm text-destructive">{errors.customer.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer-password">Password</Label>
                  <PasswordInput
                    id="customer-password"
                    name="customer-password"
                    placeholder="••••••••"
                    className={errors.customer.password ? 'border-destructive' : ''}
                    autoComplete="current-password"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const form = e.currentTarget.form;
                        if (form) form.requestSubmit();
                      }
                    }}
                    required
                  />
                  {errors.customer.password && (
                    <p className="text-sm text-destructive">{errors.customer.password}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="customer-remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    />
                    <label
                      htmlFor="customer-remember"
                      className="text-sm cursor-pointer"
                    >
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button type="button" variant="outline" disabled>
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Google
                  </Button>
                  <Button type="button" variant="outline" disabled>
                    <Mail className="w-5 h-5 mr-2" />
                    Facebook
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground pt-4">
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-primary hover:underline font-medium">
                    Sign up free
                  </Link>
                </p>
              </form>
            </TabsContent>

            {/* Vendor Login */}
            <TabsContent value="vendor">
              <h2 className="text-2xl font-bold mb-2">Vendor Portal</h2>
              <p className="text-muted-foreground mb-6">Access your vendor dashboard</p>

              <form onSubmit={(e) => handleLogin(e, 'vendor')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="vendor-email">Email</Label>
                  <Input
                    id="vendor-email"
                    name="vendor-email"
                    type="email"
                    placeholder="vendor@example.com"
                    className={errors.vendor.email ? 'border-destructive' : ''}
                    required
                  />
                  {errors.vendor.email && (
                    <p className="text-sm text-destructive">{errors.vendor.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vendor-password">Password</Label>
                  <PasswordInput
                    id="vendor-password"
                    name="vendor-password"
                    placeholder="••••••••"
                    className={errors.vendor.password ? 'border-destructive' : ''}
                    autoComplete="current-password"
                    required
                  />
                  {errors.vendor.password && (
                    <p className="text-sm text-destructive">{errors.vendor.password}</p>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <Link to="/forgot-password" className="text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In to Dashboard'}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Want to become a vendor?{' '}
                  <Link to="/vendor/apply" className="text-primary hover:underline font-medium">
                    Apply now
                  </Link>
                </p>
              </form>
            </TabsContent>

            {/* Admin Login */}
            <TabsContent value="admin">
              <h2 className="text-2xl font-bold mb-2">Admin Portal</h2>
              <p className="text-muted-foreground mb-6">Sign in to manage the platform</p>

              <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    name="admin-email"
                    type="email"
                    placeholder="admin@example.com"
                    className={errors.admin.email ? 'border-destructive' : ''}
                    required
                  />
                  {errors.admin.email && (
                    <p className="text-sm text-destructive">{errors.admin.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <PasswordInput
                    id="admin-password"
                    name="admin-password"
                    placeholder="••••••••"
                    className={errors.admin.password ? 'border-destructive' : ''}
                    autoComplete="current-password"
                    required
                  />
                  {errors.admin.password && (
                    <p className="text-sm text-destructive">{errors.admin.password}</p>
                  )}
                </div>

                <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In as Admin'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-6 text-center space-y-3">
          <Link to="/" className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
            ← Back to Home
          </Link>
          <div className="pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">Demo credentials for testing:</p>
            <div className="text-xs text-muted-foreground space-y-1">
              <div><strong>Customer:</strong> customer@example.com / customer123</div>
              <div><strong>Vendor:</strong> vendor@example.com / vendor123</div>
              <div><strong>Admin:</strong> admin@example.com / admin123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
