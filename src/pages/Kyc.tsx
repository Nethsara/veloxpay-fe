import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, CheckCircle, AlertCircle, Clock, Shield } from "lucide-react";

import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { kycSchema, KycData } from "@/lib/validators";
import { useSessionStore } from "@/stores/useSessionStore";
import { kycApi } from "@/lib/api";

const kycStatusConfig = {
  NOT_STARTED: {
    label: "Not Started",
    variant: "secondary" as const,
    icon: Clock,
    description: "Complete KYC verification to unlock all features",
  },
  PENDING: {
    label: "Under Review",
    variant: "secondary" as const,
    icon: Clock,
    description: "Your documents are being reviewed by our team",
  },
  APPROVED: {
    label: "Verified",
    variant: "default" as const,
    icon: CheckCircle,
    description: "Your identity has been successfully verified",
  },
  REJECTED: {
    label: "Rejected",
    variant: "destructive" as const,
    icon: AlertCircle,
    description: "Verification failed. Please resubmit your documents",
  },
};

export default function Kyc() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [kycStatus, setKycStatus] = useState<
    "NOT_STARTED" | "PENDING" | "APPROVED" | "REJECTED"
  >("NOT_STARTED");
  const { toast } = useToast();
  const { user, updateKycStatus } = useSessionStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<KycData>({
    resolver: zodResolver(kycSchema),
  });

  const documentType = watch("documentType");

  // Load KYC status on component mount
  useEffect(() => {
    const loadKycStatus = async () => {
      try {
        const kycProfile = await kycApi.getKycStatus();
        setKycStatus(kycProfile.status);
        updateKycStatus(kycProfile.status);
      } catch (error) {
        // If no KYC profile exists, status remains NOT_STARTED
        console.log("No KYC profile found");
      }
    };

    if (user?.kycStatus) {
      setKycStatus(user.kycStatus);
    } else {
      loadKycStatus();
    }
  }, [user?.kycStatus, updateKycStatus]);

  const onSubmit = async (data: KycData) => {
    setIsSubmitting(true);

    try {
      await kycApi.submitKyc(data);

      setKycStatus("PENDING");
      updateKycStatus("PENDING");

      toast({
        title: "KYC submitted!",
        description: "Your documents have been submitted for review.",
      });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit KYC. Please try again.";

      toast({
        title: "Submission failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const kycConfig = kycStatusConfig[kycStatus];
  const KycIcon = kycConfig.icon;

  if (kycStatus === "APPROVED") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <AppHeader title="KYC Verification" />

        <div className="px-4 py-6">
          <Card className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-success/20 rounded-full mx-auto flex items-center justify-center">
              <CheckCircle size={32} className="text-success" />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                Verification Complete!
              </h2>
              <p className="text-muted-foreground">
                Your identity has been successfully verified. You now have
                access to all VeloxPay features.
              </p>
            </div>

            <Badge variant="default" className="text-sm">
              <CheckCircle size={16} className="mr-1" />
              Verified
            </Badge>
          </Card>
        </div>
      </div>
    );
  }

  if (kycStatus === "PENDING") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <AppHeader title="KYC Verification" />

        <div className="px-4 py-6">
          <Card className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-warning/20 rounded-full mx-auto flex items-center justify-center">
              <Clock size={32} className="text-warning" />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Under Review</h2>
              <p className="text-muted-foreground">
                Your documents are being reviewed by our team. This usually
                takes 1-2 business days.
              </p>
            </div>

            <Badge variant="secondary" className="text-sm">
              <Clock size={16} className="mr-1" />
              Under Review
            </Badge>
          </Card>
        </div>
      </div>
    );
  }

  if (kycStatus === "REJECTED") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <AppHeader title="KYC Verification" />

        <div className="px-4 py-6 space-y-6">
          <Card className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-destructive/20 rounded-full mx-auto flex items-center justify-center">
              <AlertCircle size={32} className="text-destructive" />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                Verification Rejected
              </h2>
              <p className="text-muted-foreground">
                Your documents were not accepted. Please review the requirements
                and resubmit.
              </p>
            </div>

            <Badge variant="destructive" className="text-sm">
              <AlertCircle size={16} className="mr-1" />
              Rejected
            </Badge>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Resubmit Documents</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Form fields would go here - same as below */}
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Resubmitting..." : "Resubmit Documents"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <AppHeader title="KYC Verification" />

      <div className="px-4 py-6 space-y-6">
        {/* Status Card */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-primary" size={24} />
            <h3 className="text-lg font-semibold">Identity Verification</h3>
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
          </div>
        </Card>

        {/* KYC Form */}
        <Card className="p-6">
          <h3 className="font-semibold mb-6">Personal Information</h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  {...register("firstName")}
                  error={errors.firstName?.message}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  {...register("lastName")}
                  error={errors.lastName?.message}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                {...register("dateOfBirth")}
                error={errors.dateOfBirth?.message}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Input
                id="nationality"
                placeholder="e.g., US, UK, CA"
                {...register("nationality")}
                error={errors.nationality?.message}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="documentType">Document Type</Label>
              <Select
                onValueChange={(value) =>
                  setValue("documentType", value as any)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PASSPORT">Passport</SelectItem>
                  <SelectItem value="DRIVERS_LICENSE">
                    Driver's License
                  </SelectItem>
                  <SelectItem value="NATIONAL_ID">National ID</SelectItem>
                </SelectContent>
              </Select>
              {errors.documentType && (
                <p className="text-sm text-destructive">
                  {errors.documentType.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="documentNumber">Document Number</Label>
              <Input
                id="documentNumber"
                placeholder="Enter document number"
                {...register("documentNumber")}
                error={errors.documentNumber?.message}
              />
            </div>

            {/* Document Upload Section */}
            <div className="space-y-4">
              <h4 className="font-medium">Document Upload</h4>
              <p className="text-sm text-muted-foreground">
                Upload clear photos of your documents. All text should be
                clearly readable.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Front of Document</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload
                      size={24}
                      className="mx-auto mb-2 text-muted-foreground"
                    />
                    <p className="text-sm text-muted-foreground">
                      Upload front image
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Back of Document</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload
                      size={24}
                      className="mx-auto mb-2 text-muted-foreground"
                    />
                    <p className="text-sm text-muted-foreground">
                      Upload back image
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Selfie with Document</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload
                      size={24}
                      className="mx-auto mb-2 text-muted-foreground"
                    />
                    <p className="text-sm text-muted-foreground">
                      Upload selfie
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit for Verification"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
