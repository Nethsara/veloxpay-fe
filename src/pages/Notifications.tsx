import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Trash2,
  Settings
} from 'lucide-react';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  type: 'transaction' | 'security' | 'system' | 'promotion';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'transaction',
    title: 'Transaction Completed',
    message: 'Your transfer of $150.00 to john@example.com has been completed successfully.',
    timestamp: '2024-03-15T14:30:00Z',
    read: false,
    priority: 'medium'
  },
  {
    id: '2',
    type: 'security',
    title: 'New Device Login',
    message: 'A new device logged into your account from Chrome on Windows. If this wasn\'t you, please secure your account.',
    timestamp: '2024-03-15T09:15:00Z',
    read: false,
    priority: 'high'
  },
  {
    id: '3',
    type: 'transaction',
    title: 'Deposit Received',
    message: 'Your card deposit of $500.00 has been processed and added to your wallet.',
    timestamp: '2024-03-14T16:45:00Z',
    read: true,
    priority: 'medium'
  },
  {
    id: '4',
    type: 'system',
    title: 'Maintenance Scheduled',
    message: 'System maintenance is scheduled for tonight from 2:00 AM to 4:00 AM EST. Services may be temporarily unavailable.',
    timestamp: '2024-03-14T10:00:00Z',
    read: true,
    priority: 'low'
  },
  {
    id: '5',
    type: 'promotion',
    title: 'New Feature Available',
    message: 'Try our new instant transfer feature! Send money to friends and family in seconds.',
    timestamp: '2024-03-13T12:00:00Z',
    read: true,
    priority: 'low'
  },
  {
    id: '6',
    type: 'security',
    title: 'Password Changed',
    message: 'Your account password was successfully changed. If you didn\'t make this change, contact support immediately.',
    timestamp: '2024-03-12T18:20:00Z',
    read: true,
    priority: 'high'
  }
];

const NotificationIcon = ({ type, priority }: { type: Notification['type'], priority: Notification['priority'] }) => {
  const iconProps = {
    size: 20,
    className: cn(
      priority === 'high' ? 'text-destructive' :
      priority === 'medium' ? 'text-warning' :
      'text-muted-foreground'
    )
  };

  switch (type) {
    case 'transaction':
      return <CheckCircle {...iconProps} />;
    case 'security':
      return <AlertTriangle {...iconProps} />;
    case 'system':
      return <Info {...iconProps} />;
    case 'promotion':
      return <Bell {...iconProps} />;
    default:
      return <Bell {...iconProps} />;
  }
};

const NotificationCard = ({ 
  notification, 
  onMarkAsRead, 
  onDelete 
}: { 
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}) => (
  <Card className={cn(
    "p-4 shadow-elevated transition-smooth hover:shadow-lg",
    !notification.read && "bg-accent/50 border-primary/20"
  )}>
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
        <NotificationIcon type={notification.type} priority={notification.priority} />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className={cn(
            "font-medium text-sm",
            !notification.read ? "text-foreground" : "text-muted-foreground"
          )}>
            {notification.title}
          </h3>
          <div className="flex items-center gap-2 flex-shrink-0">
            {!notification.read && (
              <div className="w-2 h-2 bg-primary rounded-full" />
            )}
            <Badge 
              variant={
                notification.priority === 'high' ? 'destructive' :
                notification.priority === 'medium' ? 'secondary' :
                'outline'
              }
              className="text-xs"
            >
              {notification.priority}
            </Badge>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
          {notification.message}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {formatDate(notification.timestamp)}
          </span>
          
          <div className="flex items-center gap-2">
            {!notification.read && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onMarkAsRead(notification.id)}
                className="text-xs"
              >
                <CheckCircle size={14} className="mr-1" />
                Mark as read
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onDelete(notification.id)}
              className="text-xs text-destructive hover:text-destructive"
            >
              <Trash2 size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Card>
);

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notification.read;
    return notification.type === activeTab;
  });

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 pt-6 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Notifications</h1>
            <p className="text-muted-foreground">
              Stay updated with your account activity
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount} unread
                </Badge>
              )}
            </p>
          </div>
          
          <Button variant="outline" size="sm">
            <Settings size={16} className="mr-2" />
            Settings
          </Button>
        </div>

        {/* Action Buttons */}
        {notifications.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-6">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={handleMarkAllAsRead}>
                <CheckCircle size={16} className="mr-2" />
                Mark all as read ({unreadCount})
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleClearAll} className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
              <Trash2 size={16} className="mr-2" />
              Clear all
            </Button>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="transaction">Transactions</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <Card className="p-8 text-center shadow-elevated">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bell size={24} className="text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-2">No notifications</h3>
                <p className="text-muted-foreground">
                  {activeTab === 'unread' 
                    ? "You're all caught up! No unread notifications."
                    : "You don't have any notifications yet."
                  }
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onMarkAsRead={handleMarkAsRead}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}