import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Bell,
  Package,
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
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead
} from '@/Api/ApiService';
import { NotificationItem } from '@/types';

interface NotificationWithIcon extends NotificationItem {
  icon: any;
  iconColor: string;
}

const Notifications = () => {
  const { isMobile } = useResponsive();
  const [notifications, setNotifications] = useState<NotificationWithIcon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getIconForType = (type: string) => {
    switch (type) {
      case 'order':
        return { icon: Package, iconColor: 'text-primary' };
      case 'shipping':
        return { icon: CheckCircle, iconColor: 'text-success' };
      case 'promotion':
      case 'product':
        return { icon: Star, iconColor: 'text-warning' };
      case 'system':
      case 'vendor_approval':
        return { icon: AlertCircle, iconColor: 'text-destructive' };
      case 'review':
      case 'message':
      default:
        return { icon: Info, iconColor: 'text-accent' };
    }
  };

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const data = await getNotifications();
        const notificationsWithIcons = data.map(n => ({
          ...n,
          ...getIconForType(n.type)
        }));
        setNotifications(notificationsWithIcons);
      } catch (err) {
        console.error('Error fetching notifications:', err);
        setError('Failed to load notifications');
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = async (id: string) => {
    try {
      await markNotificationRead(id);
      setNotifications(notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (err) {
      console.error('Error marking notification as read:', err);
      toast.error('Failed to mark as read');
    }
  };

  const markAllAsRead = async () => {
    try {
      await markAllNotificationsRead();
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      toast.success('All notifications marked as read');
    } catch (err) {
      console.error('Error marking all as read:', err);
      toast.error('Failed to mark all as read');
    }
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
          <h1 className="text-3xl font-bold mb-6">Notifications</h1>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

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
