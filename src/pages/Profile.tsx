import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useSessionStore } from "@/stores/useSessionStore";
import { profileSchema, ProfileData } from "@/lib/validators";
import { usersApi, authApi } from "@/lib/api";
import {
  User,
  Mail,
  Phone,
  Shield,
  Bell,
  Lock,
  LogOut,
  Camera,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";

const kycStatusConfig = {
  NOT_STARTED: {
    label: "Not Started",
    variant: "secondary" as const,
    icon: Clock,
    description: "Start your KYC verification to unlock all features",
  },
  PENDING: {
    label: "Pending Review",
    variant: "secondary" as const,
    icon: Clock,
    description: "Your documents are being reviewed",
  },
  APPROVED: {
    label: "Verified",
    variant: "default" as const,
    icon: CheckCircle,
    description: "Your account is fully verified",
  },
  REJECTED: {
    label: "Rejected",
    variant: "destructive" as const,
    icon: AlertCircle,
    description: "Verification failed. Please resubmit your documents",
  },
};

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    transactionAlerts: true,
    securityAlerts: true,
  });

  const { toast } = useToast();
  const { user, clearSession } = useSessionStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      phoneNumber: user?.phoneNumber || "",
    },
  });

  // Update form when user data changes
  useEffect(() => {
    if (user) {
      reset({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phoneNumber: user.phoneNumber || "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileData) => {
    try {
      const updatedUser = await usersApi.updateProfile(data);

      // Update the user in the store
      useSessionStore.getState().updateUser(updatedUser);

      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });

      setIsEditing(false);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        "There was an error updating your profile.";

      toast({
        title: "Update failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      // Continue with logout even if API call fails
      console.error("Logout API call failed:", error);
    } finally {
      clearSession();
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      });
    }
  };

  const kycConfig = user
    ? kycStatusConfig[user.kycStatus]
    : kycStatusConfig["NOT_STARTED"];
  const KycIcon = kycConfig.icon;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 pt-6 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Profile Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            {/* Profile Card */}
            <Card className="p-6 shadow-elevated">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-2xl font-bold bg-gradient-primary text-primary-foreground">
                      {user?.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon-sm"
                    variant="secondary"
                    className="absolute -bottom-1 -right-1 rounded-full shadow-elevated"
                  >
                    <Camera size={14} />
                  </Button>
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-foreground">
                    {user?.firstName && user?.lastName
                      ? `${user.firstName} ${user.lastName}`
                      : user?.firstName || user?.lastName || "User"}
                  </h2>
                  <p className="text-muted-foreground">
                    {user?.email || "user@example.com"}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <KycIcon
                      size={16}
                      className={`text-${
                        kycConfig.variant === "default"
                          ? "success"
                          : kycConfig.variant === "destructive"
                          ? "destructive"
                          : "muted-foreground"
                      }`}
                    />
                    <Badge variant={kycConfig.variant}>{kycConfig.label}</Badge>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      disabled={!isEditing}
                      error={errors.firstName?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      {...register("lastName")}
                      disabled={!isEditing}
                      error={errors.lastName?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      {...register("phoneNumber")}
                      disabled={!isEditing}
                      error={errors.phoneNumber?.message}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="text-muted-foreground"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  {isEditing ? (
                    <>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Save Changes"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsEditing(false);
                          reset();
                        }}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button type="button" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </Button>
                  )}
                </div>
              </form>
            </Card>

            {/* KYC Status Card */}
            <Card className="p-6 shadow-elevated">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-primary" size={24} />
                <h3 className="text-lg font-semibold text-foreground">
                  KYC Verification
                </h3>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground mb-1">
                    {kycConfig.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <KycIcon size={16} />
                    <Badge variant={kycConfig.variant}>{kycConfig.label}</Badge>
                  </div>
                </div>

                {user?.kycStatus === "NOT_STARTED" && (
                  <Button variant="primary">Start Verification</Button>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="p-6 shadow-elevated">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="text-primary" size={24} />
                <h3 className="text-lg font-semibold text-foreground">
                  Security Settings
                </h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Change Password
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Update your password regularly for security
                    </p>
                  </div>
                  <Button variant="outline">Change</Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Button variant="outline">Enable</Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Active Sessions
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Manage your active login sessions
                    </p>
                  </div>
                  <Button variant="outline">View</Button>
                </div>

                <Separator />

                <div className="flex items-center justify-between text-destructive">
                  <div>
                    <h4 className="font-medium">Sign Out All Devices</h4>
                    <p className="text-sm">
                      Sign out from all devices except this one
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    Sign Out
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6 shadow-elevated">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="text-primary" size={24} />
                <h3 className="text-lg font-semibold text-foreground">
                  Notification Preferences
                </h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Email Notifications
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Receive updates via email
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({
                        ...prev,
                        emailNotifications: checked,
                      }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Push Notifications
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Receive push notifications on your device
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({
                        ...prev,
                        pushNotifications: checked,
                      }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Transaction Alerts
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Get notified about transaction activities
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.transactionAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({
                        ...prev,
                        transactionAlerts: checked,
                      }))
                    }
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">
                      Security Alerts
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Important security notifications
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.securityAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({
                        ...prev,
                        securityAlerts: checked,
                      }))
                    }
                  />
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Logout Section */}
        <Card className="p-6 shadow-elevated mt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">Sign Out</h3>
              <p className="text-sm text-muted-foreground">
                Sign out of your VeloxPay account
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
