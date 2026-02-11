import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { User, Transaction } from '@/types/banking';
import { updateUserBalance } from '@/lib/auth';
import { getTransactions, saveTransactions, getUsers } from '@/lib/storage';
import { Send } from 'lucide-react';

interface TransferFormProps {
  user: User;
  onSuccess: () => void;
}

export const TransferForm = ({ user, onSuccess }: TransferFormProps) => {
  const [recipientAccount, setRecipientAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const transferAmount = parseFloat(amount);

    if (!transferAmount || transferAmount <= 0) {
      toast.error('Please enter a valid amount');
      setLoading(false);
      return;
    }

    if (transferAmount > user.balance) {
      toast.error('Insufficient balance');
      setLoading(false);
      return;
    }

    const users = getUsers();
    const recipient = users.find(u => u.accountNumber === recipientAccount && u.role === 'customer' && !u.isBlocked);

    if (!recipient) {
      toast.error('Recipient account not found or blocked');
      setLoading(false);
      return;
    }

    if (recipient.id === user.id) {
      toast.error('Cannot transfer to your own account');
      setLoading(false);
      return;
    }

    // Update balances
    updateUserBalance(user.id, user.balance - transferAmount);
    updateUserBalance(recipient.id, recipient.balance + transferAmount);

    // Record transactions
    const transactions = getTransactions();
    const timestamp = new Date().toISOString();

    const senderTransaction: Transaction = {
      id: `txn-${Date.now()}-1`,
      userId: user.id,
      type: 'transfer-sent',
      amount: transferAmount,
      description: description || 'Money transfer',
      recipientId: recipient.id,
      recipientName: recipient.name,
      timestamp,
    };

    const recipientTransaction: Transaction = {
      id: `txn-${Date.now()}-2`,
      userId: recipient.id,
      type: 'transfer-received',
      amount: transferAmount,
      description: description || 'Money received',
      recipientId: user.id,
      recipientName: user.name,
      timestamp,
    };

    transactions.push(senderTransaction, recipientTransaction);
    saveTransactions(transactions);

    toast.success(`Successfully transferred $${transferAmount.toFixed(2)} to ${recipient.name}`);
    setRecipientAccount('');
    setAmount('');
    setDescription('');
    setLoading(false);
    onSuccess();
  };

  return (
    <Card className="shadow-card hover:shadow-card-hover transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-5 w-5 text-accent" />
          Transfer Money
        </CardTitle>
        <CardDescription>Send funds to another Horizon account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleTransfer} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Account Number</Label>
            <Input
              id="recipient"
              placeholder="HRZ1234567890"
              value={recipientAccount}
              onChange={(e) => setRecipientAccount(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="transfer-amount">Amount ($)</Label>
            <Input
              id="transfer-amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="transfer-description">Description (Optional)</Label>
            <Input
              id="transfer-description"
              placeholder="e.g., Payment for services"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-gradient-primary">
            {loading ? 'Processing...' : 'Transfer'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
