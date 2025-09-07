import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { QrCode, Scan, Loader2, CheckCircle } from "lucide-react";

import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { transferSchema, TransferData } from "@/lib/validators";
import { formatCurrency, formatAddress } from "@/lib/format";
import { useIdempotencyKey } from "@/hooks/useIdempotencyKey";
import { transfersApi } from "@/lib/api";

export default function Transfer() {
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [isLoading, setIsLoading] = useState(false);
  const [transferData, setTransferData] = useState<TransferData | null>(null);
  const { toast } = useToast();
  const { generateKey } = useIdempotencyKey();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<TransferData>({
    resolver: zodResolver(transferSchema),
  });

  const watchedAmount = watch("amount");
  const estimatedFee = watchedAmount ? watchedAmount * 0.001 : 0; // 0.1% fee

  const onSubmit = (data: TransferData) => {
    setTransferData(data);
    setStep("confirm");
  };

  const confirmTransfer = async () => {
    if (!transferData) return;

    setIsLoading(true);

    try {
      const idempotencyKey = generateKey();

      const transfer = await transfersApi.createTransfer(
        transferData,
        idempotencyKey
      );

      toast({
        title: "Transfer sent!",
        description: "Your USDC transfer has been initiated.",
      });

      setStep("success");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Please try again or contact support.";

      toast({
        title: "Transfer failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <AppHeader title="Transfer Sent" />

        <div className="px-4 py-6">
          <Card className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-success/20 rounded-full mx-auto flex items-center justify-center">
              <CheckCircle size={32} className="text-success" />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                Transfer Successful!
              </h2>
              <p className="text-muted-foreground">
                Your transfer of {formatCurrency(transferData?.amount || 0)} to{" "}
                {formatAddress(transferData?.recipientAddress || "")} has been
                sent.
              </p>
            </div>

            <div className="bg-accent/20 rounded-xl p-4">
              <p className="text-sm text-muted-foreground mb-1">
                Transaction ID
              </p>
              <p className="font-mono text-sm">tx_1234567890abcdef...</p>
            </div>

            <div className="space-y-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => {
                  setStep("form");
                  setTransferData(null);
                }}
              >
                Send Another Transfer
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => window.history.back()}
              >
                Back to Dashboard
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (step === "confirm") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <AppHeader title="Confirm Transfer" />

        <div className="px-4 py-6 space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">Transfer Details</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span className="font-medium">
                  {formatAddress(transferData?.recipientAddress || "")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-medium">
                  {formatCurrency(transferData?.amount || 0)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="font-medium">
                  {formatCurrency(estimatedFee)}
                </span>
              </div>

              {transferData?.reference && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference</span>
                  <span className="font-medium">{transferData.reference}</span>
                </div>
              )}

              <hr className="border-border" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>
                  {formatCurrency((transferData?.amount || 0) + estimatedFee)}
                </span>
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={confirmTransfer}
              disabled={isLoading}
            >
              {isLoading && <Loader2 size={16} className="animate-spin mr-2" />}
              Confirm Transfer
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => setStep("form")}
              disabled={isLoading}
            >
              Back to Edit
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <AppHeader title="Send USDC" />

      <div className="px-4 py-6">
        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="recipientAddress">Recipient Address</Label>
              <div className="flex gap-2">
                <Input
                  id="recipientAddress"
                  placeholder="Enter Solana wallet address"
                  {...register("recipientAddress")}
                  error={errors.recipientAddress?.message}
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="icon">
                  <Scan size={16} />
                </Button>
                <Button type="button" variant="outline" size="icon">
                  <QrCode size={16} />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USDC)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("amount", { valueAsNumber: true })}
                error={errors.amount?.message}
              />
              {watchedAmount && (
                <p className="text-sm text-muted-foreground">
                  Network fee: {formatCurrency(estimatedFee)} • Total:{" "}
                  {formatCurrency(watchedAmount + estimatedFee)}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="reference">Reference (Optional)</Label>
              <Textarea
                id="reference"
                placeholder="Add a note for this transfer..."
                {...register("reference")}
                className="resize-none"
                rows={3}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Review Transfer
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
