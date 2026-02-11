import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Shield, Wallet, TrendingUp, Users, ChevronRight } from 'lucide-react';
import heroImage from '@/assets/hero-banking.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Horizon Banking
          </h1>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link to="/customer-auth">Customer Login</Link>
            </Button>
            <Button className="bg-gradient-accent shadow-accent" asChild>
              <Link to="/admin-auth">Admin Portal</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold leading-tight">
              Banking Made{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Simple & Secure
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Experience the future of digital banking with Horizon. Manage your finances with
              confidence, transfer money instantly, and track every transaction with ease.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-gradient-accent shadow-accent" asChild>
                <Link to="/customer-auth">
                  Get Started <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/admin-auth">Admin Access</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImage}
              alt="Modern digital banking interface"
              className="rounded-2xl shadow-card-hover w-full"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Why Choose Horizon?</h3>
          <p className="text-xl text-muted-foreground">
            Powerful features designed for your financial success
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-card hover:shadow-card-hover transition-all">
            <CardHeader>
              <Shield className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Secure & Safe</CardTitle>
              <CardDescription>
                Bank-grade security with encrypted transactions and protected accounts
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-all">
            <CardHeader>
              <Wallet className="h-12 w-12 text-accent mb-4" />
              <CardTitle>Easy Transfers</CardTitle>
              <CardDescription>
                Send money instantly to any Horizon account with just an account number
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-all">
            <CardHeader>
              <TrendingUp className="h-12 w-12 text-success mb-4" />
              <CardTitle>Smart Tracking</CardTitle>
              <CardDescription>
                Monitor your transactions with intelligent weekly and monthly filters
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-card hover:shadow-card-hover transition-all">
            <CardHeader>
              <Users className="h-12 w-12 text-primary mb-4" />
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Complete admin control with user oversight and account management
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-primary text-primary-foreground shadow-card-hover">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of customers who trust Horizon for their banking needs
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/customer-auth">
                Open Your Account Today <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2025 Horizon Banking Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
