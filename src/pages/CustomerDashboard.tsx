import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { User } from '@/types/banking';
import { logoutUser } from '@/lib/auth';
import { getCurrentUser, getUsers } from '@/lib/storage';
import { DepositForm } from '@/components/DepositForm';
import { TransferForm } from '@/components/TransferForm';
import { TransactionHistory } from '@/components/TransactionHistory';
import { ProfileSettings } from '@/components/ProfileSettings';
import { Wallet, LogOut, TrendingUp } from 'lucide-react';

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'customer') {
      navigate('/customer-auth');
      return;
    }
    
    // Refresh user data from storage to get latest balance
    const users = getUsers();
    const updatedUser = users.find(u => u.id === currentUser.id);
    setUser(updatedUser || currentUser);
  }, [navigate]);

  const refreshUserData = () => {
    const users = getUsers();
    const updatedUser = users.find(u => u.id === user?.id);
    if (updatedUser) {
      setUser(updatedUser);
    }
  };

  const handleLogout = () => {
    logoutUser();
    toast.success('Logged out successfully');
    navigate('/customer-auth');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Horizon Banking
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Welcome back,</p>
              <p className="font-semibold">{user.name}</p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Account Overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-card-hover bg-gradient-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Current Balance
              </CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Your available funds
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-5xl font-bold">${user.balance.toFixed(2)}</p>
            </CardContent>
          </Card>

          <Card className="shadow-card-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Account Details
              </CardTitle>
              <CardDescription>Your account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Account Number</p>
                <p className="font-mono font-bold text-lg">{user.accountNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Holder</p>
                <p className="font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="deposit">Deposit</TabsTrigger>
            <TabsTrigger value="transfer">Transfer</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <TransactionHistory userId={user.id} />
          </TabsContent>

          <TabsContent value="deposit">
            <div className="grid md:grid-cols-2 gap-6">
              <DepositForm user={user} onSuccess={refreshUserData} />
            </div>
          </TabsContent>

          <TabsContent value="transfer">
            <div className="grid md:grid-cols-2 gap-6">
              <TransferForm user={user} onSuccess={refreshUserData} />
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <div className="grid md:grid-cols-2 gap-6">
              <ProfileSettings user={user} onUpdate={setUser} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CustomerDashboard;
