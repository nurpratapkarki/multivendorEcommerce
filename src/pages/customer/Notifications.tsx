import { useState } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Bell, 
  Package, 
  ShoppingBag, 
  AlertCircle, 
  CheckCircle, 
  Info, 
  Star,
  Trash2,
  Settings,
  X
} from 'lucide-react';
import { useResponsive } from '@/hooks/useResponsive';
import { toast } from 'sonner';

interface Notification {
  id: string;
  type: 'order' | 'message' | 'promotion' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: any;
  iconColor: string;
}

const Notifications = () => {
  const { isMobile } = useResponsive();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order',
      title: 'Order Shipped',
      message: 'Your order #ORD-001 has been shipped and is on its way!',
      timestamp: '2 hours ago',
      read: false,
      icon: Package,
      iconColor: 'text-primary'
    },
    {
      id: '2',
      type: 'order',
      title: 'Order Delivered',
      message: 'Your order #ORD-002 has been delivered successfully.',
      timestamp: '1 day ago',
      read: true,
      icon: CheckCircle,
      iconColor: 'text-success'
    },
    {
      id: '3',
      type: 'promotion',
      title: 'Special Offer!',
      message: 'Get 20% off on all electronics this weekend. Use code TECH20',
      timestamp: '2 days ago',
      read: false,
      icon: Star,
      iconColor: 'text-warning'
    },
    {
      id: '4',
      type: 'system',
      title: 'Password Changed',
      message: 'Your password was successfully changed. If this wasn\'t you, please contact support.',
      timestamp: '3 days ago',
      read: true,
      icon: AlertCircle,
      iconColor: 'text-destructive'
    },
    {
      id: '5',
      type: 'message',
      title: 'New Review Request',
      message: 'How was your recent purchase? Share your experience and help other shoppers!',
      timestamp: '4 days ago',
      read: true,
      icon: Info,
      iconColor: 'text-accent'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  const filterNotifications = (type?: string) => {
    if (!type) return notifications;
    return notifications.filter(n => n.type === type);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Bell className="w-8 h-8 text-primary" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-white">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold">Notifications</h1>
                <p className="text-sm text-muted-foreground">
                  {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                </p>
              </div>
            </div>
            <a href="/profile">
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
            </a>
          </div>

          {/* Actions */}
          {notifications.length > 0 && (
            <div className="flex gap-2 mb-6">
              <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0}>
                Mark All as Read
              </Button>
              <Button variant="outline" size="sm" onClick={clearAll}>
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            </div>
          )}

          {/* Notifications List */}
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">
                All
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2 h-5 px-1.5">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="order">
                <Package className="w-4 h-4 mr-1" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="message">
                <Info className="w-4 h-4 mr-1" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="promotion">
                <Star className="w-4 h-4 mr-1" />
                Promos
              </TabsTrigger>
              <TabsTrigger value="system">
                <AlertCircle className="w-4 h-4 mr-1" />
                System
              </TabsTrigger>
            </TabsList>

            {['all', 'order', 'message', 'promotion', 'system'].map((tab) => (
              <TabsContent key={tab} value={tab} className="space-y-3">
                {filterNotifications(tab === 'all' ? undefined : tab).length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                      <p className="text-muted-foreground">No notifications</p>
                    </CardContent>
                  </Card>
                ) : (
                  filterNotifications(tab === 'all' ? undefined : tab).map((notification) => (
                    <Card 
                      key={notification.id}
                      className={`${!notification.read ? 'border-primary/50 bg-primary/5' : ''} hover:shadow-md transition-shadow`}
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${notification.iconColor}`}>
                            <notification.icon className="w-5 h-5" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h3 className="font-semibold flex items-center gap-2">
                                {notification.title}
                                {!notification.read && (
                                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                                )}
                              </h3>
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">
                                {notification.timestamp}
                              </span>
                              {!notification.read && (
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => markAsRead(notification.id)}
                                  className="h-7 text-xs"
                                >
                                  Mark as Read
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Notifications;
