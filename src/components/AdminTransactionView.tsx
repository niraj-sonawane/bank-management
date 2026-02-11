import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getTransactions, getUsers } from '@/lib/storage';
import { format } from 'date-fns';
import { ArrowDownRight, ArrowUpRight, DollarSign, Receipt } from 'lucide-react';

export const AdminTransactionView = () => {
  const [selectedUser, setSelectedUser] = useState<string>('all');
  
  const users = getUsers().filter(u => u.role === 'customer');
  const allTransactions = getTransactions();

  const filteredTransactions = selectedUser === 'all'
    ? allTransactions
    : allTransactions.filter(t => t.userId === selectedUser);

  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown User';
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <DollarSign className="h-4 w-4 text-success" />;
      case 'transfer-sent':
        return <ArrowUpRight className="h-4 w-4 text-destructive" />;
      case 'transfer-received':
        return <ArrowDownRight className="h-4 w-4 text-success" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Transaction Monitoring</h2>
          <p className="text-muted-foreground">View all customer transactions</p>
        </div>
        <Select value={selectedUser} onValueChange={setSelectedUser}>
          <SelectTrigger className="w-[250px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Customers</SelectItem>
            {users.map(user => (
              <SelectItem key={user.id} value={user.id}>
                {user.name} ({user.accountNumber})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" />
            Transaction Records
          </CardTitle>
          <CardDescription>
            {selectedUser === 'all'
              ? 'Showing all transactions'
              : `Showing transactions for ${getUserName(selectedUser)}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {sortedTransactions.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No transactions found</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date & Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTransactionIcon(transaction.type)}
                        <span className="capitalize">
                          {transaction.type.replace('-', ' ')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      {getUserName(transaction.userId)}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{transaction.description}</p>
                        {transaction.recipientName && (
                          <p className="text-xs text-muted-foreground">
                            {transaction.type === 'transfer-sent' ? 'To: ' : 'From: '}
                            {transaction.recipientName}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-bold ${
                          transaction.type === 'transfer-sent'
                            ? 'text-destructive'
                            : 'text-success'
                        }`}
                      >
                        {transaction.type === 'transfer-sent' ? '-' : '+'}
                        ${transaction.amount.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(transaction.timestamp), 'MMM dd, yyyy hh:mm a')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
