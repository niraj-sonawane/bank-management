import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { User, Transaction } from '@/types/banking';
import { updateUserBalance } from '@/lib/auth';
import { getTransactions, saveTransactions } from '@/lib/storage';
import { DollarSign } from 'lucide-react';

interface DepositFormProps {
  user: User;
  onSuccess: () => void;
}

export const DepositForm = ({ user, onSuccess }: DepositFormProps) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const depositAmount = parseFloat(amount);

    if (!depositAmount || depositAmount <= 0) {
      toast.error('Please enter a valid amount');
      setLoading(false);
      return;
    }

    const newBalance = user.balance + depositAmount;
    updateUserBalance(user.id, newBalance);

    const transactions = getTransactions();
    const newTransaction: Transaction = {
      id: `txn-${Date.now()}`,
      userId: user.id,
      type: 'deposit',
      amount: depositAmount,
      description: description || 'Cash deposit',
      timestamp: new Date().toISOString(),
    };

    transactions.push(newTransaction);
    saveTransactions(transactions);

    toast.success(`Successfully deposited $${depositAmount.toFixed(2)}`);
    setAmount('');
    setDescription('');
    setLoading(false);
    onSuccess();
  };

  return (
    <Card className="shadow-card hover:shadow-card-hover transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-success" />
          Deposit Money
        </CardTitle>
        <CardDescription>Add funds to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleDeposit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="e.g., Salary, Savings"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-gradient-accent">
            {loading ? 'Processing...' : 'Deposit'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
