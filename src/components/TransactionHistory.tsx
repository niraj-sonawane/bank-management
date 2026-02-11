import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction } from '@/types/banking';
import { getTransactions } from '@/lib/storage';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowDownRight, ArrowUpRight, DollarSign, History } from 'lucide-react';
import { format, startOfWeek, startOfMonth, isAfter } from 'date-fns';

interface TransactionHistoryProps {
  userId: string;
}

export const TransactionHistory = ({ userId }: TransactionHistoryProps) => {
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');
  const transactions = getTransactions().filter(t => t.userId === userId);

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    
    if (filter === 'week') {
      const weekStart = startOfWeek(now, { weekStartsOn: 1 });
      return transactions.filter(t => isAfter(new Date(t.timestamp), weekStart));
    }
    
    if (filter === 'month') {
      const monthStart = startOfMonth(now);
      return transactions.filter(t => isAfter(new Date(t.timestamp), monthStart));
    }
    
    return transactions;
  }, [filter, transactions]);

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return <DollarSign className="h-4 w-4 text-success" />;
      case 'transfer-sent':
        return <ArrowUpRight className="h-4 w-4 text-destructive" />;
      case 'transfer-received':
        return <ArrowDownRight className="h-4 w-4 text-success" />;
    }
  };

  const getTransactionColor = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
      case 'transfer-received':
        return 'text-success';
      case 'transfer-sent':
        return 'text-destructive';
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Transaction History
            </CardTitle>
            <CardDescription>View your recent transactions</CardDescription>
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {sortedTransactions.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No transactions found</p>
        ) : (
          <div className="space-y-3">
            {sortedTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-muted">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    {transaction.recipientName && (
                      <p className="text-sm text-muted-foreground">
                        {transaction.type === 'transfer-sent' ? 'To: ' : 'From: '}
                        {transaction.recipientName}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(transaction.timestamp), 'MMM dd, yyyy hh:mm a')}
                    </p>
                  </div>
                </div>
                <p className={`font-bold ${getTransactionColor(transaction.type)}`}>
                  {transaction.type === 'transfer-sent' ? '-' : '+'}
                  ${transaction.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
