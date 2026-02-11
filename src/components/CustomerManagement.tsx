import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { User } from '@/types/banking';
import { getUsers, saveUsers, generateAccountNumber } from '@/lib/storage';
import { UserPlus, Trash2, Ban, CheckCircle, Edit } from 'lucide-react';

export const CustomerManagement = () => {
  const [customers, setCustomers] = useState<User[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    balance: '0',
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    const users = getUsers();
    setCustomers(users.filter(u => u.role === 'customer'));
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    
    const users = getUsers();
    
    if (users.some(u => u.email === newUser.email)) {
      toast.error('Email already exists');
      return;
    }

    const customer: User = {
      id: `user-${Date.now()}`,
      email: newUser.email,
      password: newUser.password,
      name: newUser.name,
      role: 'customer',
      balance: parseFloat(newUser.balance) || 0,
      accountNumber: generateAccountNumber(),
      isBlocked: false,
      createdAt: new Date().toISOString(),
    };

    users.push(customer);
    saveUsers(users);
    
    toast.success('Customer added successfully');
    setNewUser({ name: '', email: '', password: '', balance: '0' });
    setIsAddDialogOpen(false);
    loadCustomers();
  };

  const handleDeleteCustomer = (userId: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) return;
    
    const users = getUsers();
    const filtered = users.filter(u => u.id !== userId);
    saveUsers(filtered);
    
    toast.success('Customer deleted successfully');
    loadCustomers();
  };

  const handleToggleBlock = (user: User) => {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      users[userIndex].isBlocked = !users[userIndex].isBlocked;
      saveUsers(users);
      
      toast.success(users[userIndex].isBlocked ? 'Customer blocked' : 'Customer unblocked');
      loadCustomers();
    }
  };

  const handleUpdateBalance = (user: User, newBalance: string) => {
    const balance = parseFloat(newBalance);
    
    if (isNaN(balance) || balance < 0) {
      toast.error('Invalid balance amount');
      return;
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      users[userIndex].balance = balance;
      saveUsers(users);
      
      toast.success('Balance updated successfully');
      setEditingUser(null);
      loadCustomers();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Customer Management</h2>
          <p className="text-muted-foreground">Manage all customer accounts</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-accent shadow-accent">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>Create a new customer account</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-name">Full Name</Label>
                <Input
                  id="new-name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-email">Email</Label>
                <Input
                  id="new-email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-balance">Initial Balance ($)</Label>
                <Input
                  id="new-balance"
                  type="number"
                  step="0.01"
                  value={newUser.balance}
                  onChange={(e) => setNewUser({ ...newUser, balance: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full">Add Customer</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>All Customers</CardTitle>
          <CardDescription>View and manage customer accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Account Number</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell className="font-mono text-sm">{customer.accountNumber}</TableCell>
                  <TableCell>
                    {editingUser?.id === customer.id ? (
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          step="0.01"
                          defaultValue={customer.balance}
                          className="w-24"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleUpdateBalance(customer, e.currentTarget.value);
                            }
                          }}
                        />
                        <Button
                          size="sm"
                          onClick={() => setEditingUser(null)}
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="font-bold">${customer.balance.toFixed(2)}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingUser(customer)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        customer.isBlocked
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-success/10 text-success'
                      }`}
                    >
                      {customer.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleBlock(customer)}
                      >
                        {customer.isBlocked ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <Ban className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteCustomer(customer.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
