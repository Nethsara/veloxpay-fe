import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useSessionStore } from "@/stores/useSessionStore";
import { formatCurrency } from "@/lib/format";
import { walletsApi, transfersApi } from "@/lib/api";
import { Wallet, WalletBalance, Transfer } from "@/lib/types/api";
import {
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Minus,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  QrCode,
  Send,
  Download,
} from "lucide-react";

export default function Wallet() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [walletBalances, setWalletBalances] = useState<WalletBalance[]>([]);
  const [recentTransfers, setRecentTransfers] = useState<Transfer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useSessionStore();

  // Load wallet data on component mount
  useEffect(() => {
    const loadWalletData = async () => {
      try {
        setIsLoading(true);

        // Load user wallets
        const userWallets = await walletsApi.getUserWallets();
        setWallets(userWallets);

        // Load balances for each wallet
        if (userWallets.length > 0) {
          const balancePromises = userWallets.map((wallet) =>
            walletsApi.getWalletBalances(wallet.id)
          );
          const balances = await Promise.all(balancePromises);
          setWalletBalances(balances);
        }

        // Load recent transfers
        const transfers = await transfersApi.getUserTransfers({ limit: 5 });
        setRecentTransfers(transfers.data);
      } catch (error: any) {
        const errorMessage =
          error.response?.data?.message || "Failed to load wallet data";
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadWalletData();
  }, [toast]);

  const handleCopyAddress = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      toast({
        title: "Address copied",
        description: "Wallet address copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy address to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleRefreshBalance = async () => {
    setIsRefreshing(true);
    try {
      // Reload wallet data
      const userWallets = await walletsApi.getUserWallets();
      setWallets(userWallets);

      if (userWallets.length > 0) {
        const balancePromises = userWallets.map((wallet) =>
          walletsApi.getWalletBalances(wallet.id)
        );
        const balances = await Promise.all(balancePromises);
        setWalletBalances(balances);
      }

      toast({
        title: "Balance updated",
        description: "Your wallet balance has been refreshed",
      });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Failed to refresh balance";
      toast({
        title: "Refresh failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Calculate total USDC balance
  const totalUsdcBalance = walletBalances.reduce(
    (sum, balance) => sum + balance.usdc,
    0
  );
  const primaryWallet = wallets.find((wallet) => wallet.isActive) || wallets[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <div className="container mx-auto px-4 pt-6 pb-20">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              My Wallet
            </h1>
            <p className="text-muted-foreground">Manage your digital assets</p>
          </div>
          <Card className="p-8 text-center">
            <RefreshCw
              size={32}
              className="animate-spin mx-auto mb-4 text-muted-foreground"
            />
            <p className="text-muted-foreground">Loading wallet data...</p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 pt-6 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">My Wallet</h1>
          <p className="text-muted-foreground">Manage your digital assets</p>
        </div>

        {/* Balance Card */}
        <Card className="p-6 mb-6 shadow-elevated bg-gradient-primary text-primary-foreground">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <WalletIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Total Balance</h2>
                <p className="text-primary-foreground/80 text-sm">
                  Available funds
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setBalanceVisible(!balanceVisible)}
                className="text-primary-foreground hover:bg-white/20"
              >
                {balanceVisible ? <EyeOff size={16} /> : <Eye size={16} />}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleRefreshBalance}
                disabled={isRefreshing}
                className="text-primary-foreground hover:bg-white/20"
              >
                <RefreshCw
                  size={16}
                  className={isRefreshing ? "animate-spin" : ""}
                />
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <div className="text-3xl font-bold mb-1">
              {balanceVisible
                ? formatCurrency(totalUsdcBalance, "USD")
                : "••••••"}
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-white/20 text-primary-foreground border-white/30"
              >
                {user?.kycStatus === "APPROVED" ? "Verified" : "Unverified"}
              </Badge>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-3">
            <Link to="/transfer">
              <Button
                variant="secondary"
                size="sm"
                className="w-full flex-col h-auto py-3 bg-white/20 hover:bg-white/30 text-primary-foreground border-white/30"
              >
                <Send size={18} className="mb-1" />
                <span className="text-xs">Send</span>
              </Button>
            </Link>

            <Button
              variant="secondary"
              size="sm"
              className="w-full flex-col h-auto py-3 bg-white/20 hover:bg-white/30 text-primary-foreground border-white/30"
            >
              <QrCode size={18} className="mb-1" />
              <span className="text-xs">Receive</span>
            </Button>

            <Link to="/deposit">
              <Button
                variant="secondary"
                size="sm"
                className="w-full flex-col h-auto py-3 bg-white/20 hover:bg-white/30 text-primary-foreground border-white/30"
              >
                <Plus size={18} className="mb-1" />
                <span className="text-xs">Deposit</span>
              </Button>
            </Link>

            <Link to="/withdraw">
              <Button
                variant="secondary"
                size="sm"
                className="w-full flex-col h-auto py-3 bg-white/20 hover:bg-white/30 text-primary-foreground border-white/30"
              >
                <Minus size={18} className="mb-1" />
                <span className="text-xs">Withdraw</span>
              </Button>
            </Link>
          </div>
        </Card>

        {/* Wallet Address */}
        {primaryWallet && (
          <Card className="p-4 mb-6 shadow-elevated">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground mb-1">
                  Wallet Address
                </h3>
                <div className="flex items-center gap-2">
                  <code className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded font-mono">
                    {truncateAddress(primaryWallet.publicKey)}
                  </code>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleCopyAddress(primaryWallet.publicKey)}
                    className="flex-shrink-0"
                  >
                    <Copy size={14} />
                  </Button>
                </div>
              </div>

              <Button variant="outline" size="sm">
                <QrCode size={16} className="mr-2" />
                QR Code
              </Button>
            </div>
          </Card>
        )}

        {/* Recent Activity */}
        <Card className="shadow-elevated">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
            <Link to="/history">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>

          <div className="divide-y divide-border">
            {recentTransfers.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <RefreshCw size={24} className="text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No recent transactions</p>
              </div>
            ) : (
              recentTransfers.map((transfer) => (
                <div
                  key={transfer.id}
                  className="p-4 hover:bg-accent transition-smooth"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                        <ArrowUpRight className="text-destructive" size={20} />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          Transfer
                        </div>
                        <div className="text-sm text-muted-foreground">
                          To {truncateAddress(transfer.recipientAddress)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold text-foreground">
                        -{formatCurrency(transfer.amount, "USD")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(transfer.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Wallet Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-success mb-1">
              {recentTransfers.filter((t) => t.status === "CONFIRMED").length}
            </div>
            <div className="text-sm text-muted-foreground">
              Completed Transfers
            </div>
          </Card>

          <Card className="p-4 text-center shadow-elevated">
            <div className="text-2xl font-bold text-destructive mb-1">
              {recentTransfers.filter((t) => t.status === "FAILED").length}
            </div>
            <div className="text-sm text-muted-foreground">
              Failed Transfers
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
