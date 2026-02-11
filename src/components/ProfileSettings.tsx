import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { User } from '@/types/banking';
import { getUsers, saveUsers, setCurrentUser } from '@/lib/storage';
import { UserCircle } from 'lucide-react';

interface ProfileSettingsProps {
  user: User;
  onUpdate: (user: User) => void;
}

export const ProfileSettings = ({ user, onUpdate }: ProfileSettingsProps) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex === -1) {
      toast.error('User not found');
      setLoading(false);
      return;
    }

    // Check if email is already taken by another user
    if (email !== user.email && users.some(u => u.email === email && u.id !== user.id)) {
      toast.error('Email already in use');
      setLoading(false);
      return;
    }

    const updatedUser: User = {
      ...user,
      name,
      email,
      password: password || user.password,
    };

    users[userIndex] = updatedUser;
    saveUsers(users);
    setCurrentUser(updatedUser);

    toast.success('Profile updated successfully');
    setPassword('');
    setLoading(false);
    onUpdate(updatedUser);
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCircle className="h-5 w-5 text-primary" />
          Profile Settings
        </CardTitle>
        <CardDescription>Update your account information</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-name">Full Name</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-password">New Password (Optional)</Label>
            <Input
              id="profile-password"
              type="password"
              placeholder="Leave blank to keep current password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Account Number</Label>
            <Input value={user.accountNumber} disabled className="bg-muted" />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Updating...' : 'Update Profile'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
