import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CreditCard, Building2, Loader2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { withdrawSchema, type WithdrawData } from '@/lib/validators';
import { withdrawApi } from '@/lib/api/withdraw';
import { apiClient } from '@/lib/api-client';
import { formatCurrency } from '@/lib/format';

export default function Withdraw() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Mock balance query - replace with actual balance API
  const { data: balanceData } = useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      const response = await apiClient.get('/wallets/me/balance');
      return response.data;
    },
    staleTime: 30000, // 30 seconds
  });

  const availableBalance = balanceData?.usdcBalance || 0;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<WithdrawData>({
    resolver: zodResolver(withdrawSchema),
    defaultValues: {
      method: 'bank'
    }
  });

  const selectedMethod = watch('method');
  const withdrawAmount = watch('amount');

  const withdrawMutation = useMutation({
    mutationFn: withdrawApi.createSession,
    onSuccess: (data) => {
      setIsRedirecting(true);
      toast({
        title: 'Redirecting to payment provider',
        description: 'Please complete your withdrawal setup.',
      });
      
      // Redirect to provider URL
      window.location.href = data.providerUrl;
    },
    onError: (error: any) => {
      toast({
        title: 'Withdrawal failed',
        description: error.response?.data?.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: WithdrawData) => {
    if (data.amount > availableBalance) {
      toast({
        title: 'Insufficient funds',
        description: 'You cannot withdraw more than your available balance.',
        variant: 'destructive',
      });
      return;
    }
    
    withdrawMutation.mutate(data);
  };

  const isLoading = withdrawMutation.isPending || isRedirecting;
  const isInsufficientFunds = withdrawAmount && withdrawAmount > availableBalance;

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-md mx-auto p-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Button 
            variant="ghost" 
            size="icon-sm" 
            asChild
          >
            <Link to="/">
              <ArrowLeft size={20} />
            </Link>
          </Button>
          <h1 className="text-xl font-semibold">Withdraw Funds</h1>
        </div>

        {/* Available Balance */}
        <Card className="p-4 mb-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(availableBalance)}
            </p>
          </div>
        </Card>

        {/* Withdrawal Form */}
        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Withdrawal Amount (USD)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="1"
                  max={availableBalance}
                  placeholder="0.00"
                  className={`pl-8 ${isInsufficientFunds ? 'border-destructive' : ''}`}
                  {...register('amount', { valueAsNumber: true })}
                />
              </div>
              {errors.amount && (
                <p className="text-sm text-destructive">{errors.amount.message}</p>
              )}
              {isInsufficientFunds && (
                <p className="text-sm text-destructive">
                  Amount exceeds available balance
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Minimum: $1 • Maximum: {formatCurrency(availableBalance)}
              </p>
            </div>

            {/* Withdrawal Method */}
            <div className="space-y-3">
              <Label>Withdrawal Method</Label>
              <RadioGroup 
                value={selectedMethod}
                onValueChange={(value) => setValue('method', value as 'card' | 'bank')}
              >
                <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-accent/50 transition-smooth">
                  <RadioGroupItem value="bank" id="bank" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                      <Building2 size={20} className="text-success" />
                    </div>
                    <div>
                      <Label htmlFor="bank" className="font-medium cursor-pointer">
                        Bank Transfer (ACH)
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        1-3 business days • $1.00 fee
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-accent/50 transition-smooth">
                  <RadioGroupItem value="card" id="card" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                      <CreditCard size={20} className="text-warning" />
                    </div>
                    <div>
                      <Label htmlFor="card" className="font-medium cursor-pointer">
                        Debit Card
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Instant withdrawal • 1.5% fee
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
              {errors.method && (
                <p className="text-sm text-destructive">{errors.method.message}</p>
              )}
            </div>

            {/* Warning for low balance */}
            {availableBalance < 10 && (
              <Alert>
                <AlertCircle size={16} />
                <AlertDescription>
                  Your balance is low. Consider depositing funds before making large withdrawals.
                </AlertDescription>
              </Alert>
            )}

            {/* Submit Button */}
            <Button 
              type="submit" 
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isLoading || isInsufficientFunds || availableBalance === 0}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {isRedirecting ? 'Redirecting...' : 'Processing...'}
                </>
              ) : (
                'Continue to Withdrawal'
              )}
            </Button>
          </form>
        </Card>

        {/* Processing Notice */}
        <div className="mt-6 p-4 bg-accent/20 rounded-xl">
          <p className="text-sm text-muted-foreground text-center">
            💡 Withdrawals are processed securely. Bank transfers take 1-3 business days
            while debit card withdrawals are typically instant.
          </p>
        </div>
      </div>
    </div>
  );
}