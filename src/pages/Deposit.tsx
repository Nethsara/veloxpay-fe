import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, CreditCard, Building2, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { depositSchema, type DepositData } from '@/lib/validators';
import { depositApi } from '@/lib/api/deposit';

export default function Deposit() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<DepositData>({
    resolver: zodResolver(depositSchema),
    defaultValues: {
      method: 'card'
    }
  });

  const selectedMethod = watch('method');

  const depositMutation = useMutation({
    mutationFn: depositApi.createSession,
    onSuccess: (data) => {
      setIsRedirecting(true);
      toast({
        title: 'Redirecting to payment provider',
        description: 'Please complete your deposit securely.',
      });
      
      // Redirect to provider URL
      window.location.href = data.providerUrl;
    },
    onError: (error: any) => {
      toast({
        title: 'Deposit failed',
        description: error.response?.data?.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: DepositData) => {
    depositMutation.mutate(data);
  };

  const isLoading = depositMutation.isPending || isRedirecting;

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
          <h1 className="text-xl font-semibold">Add Funds</h1>
        </div>

        {/* Deposit Form */}
        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USD)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="1"
                  max="50000"
                  placeholder="0.00"
                  className="pl-8"
                  {...register('amount', { valueAsNumber: true })}
                />
              </div>
              {errors.amount && (
                <p className="text-sm text-destructive">{errors.amount.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Minimum: $1 • Maximum: $50,000
              </p>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <Label>Payment Method</Label>
              <RadioGroup 
                value={selectedMethod}
                onValueChange={(value) => setValue('method', value as 'card' | 'bank')}
              >
                <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-accent/50 transition-smooth">
                  <RadioGroupItem value="card" id="card" />
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <CreditCard size={20} className="text-primary" />
                    </div>
                    <div>
                      <Label htmlFor="card" className="font-medium cursor-pointer">
                        Credit/Debit Card
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Instant deposit • 2.9% + $0.30 fee
                      </p>
                    </div>
                  </div>
                </div>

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
              </RadioGroup>
              {errors.method && (
                <p className="text-sm text-destructive">{errors.method.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {isRedirecting ? 'Redirecting...' : 'Processing...'}
                </>
              ) : (
                'Continue to Payment'
              )}
            </Button>
          </form>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-accent/20 rounded-xl">
          <p className="text-sm text-muted-foreground text-center">
            🔒 Your payment is processed securely by our trusted payment partners.
            VeloxPay never stores your card details.
          </p>
        </div>
      </div>
    </div>
  );
}