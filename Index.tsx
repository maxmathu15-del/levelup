import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight, CheckCircle2, Users, Wallet, Clock } from "lucide-react";
import heroBanking from "@/assets/hero-banking.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-primary" />
            <span className="font-heading font-bold text-xl text-foreground">TaskHub Pro</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button variant="corporate" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanking} alt="Professional Environment" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Official Government Registered Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Earn ₹500 Daily<br />With Simple Tasks
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of verified users earning money daily through quizzes and simple verification tasks. Secure, reliable, and instant payouts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="corporate" size="xl" className="gap-2 w-full sm:w-auto">
                  Create Free Account
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Wallet className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Instant Withdrawals</h3>
              <p className="text-muted-foreground">Withdraw to UPI or Bank within 24-48 hours</p>
            </div>
            <div className="text-center p-6">
              <div className="h-14 w-14 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-7 w-7 text-success" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Easy Tasks</h3>
              <p className="text-muted-foreground">Simple quizzes and verification tasks anyone can do</p>
            </div>
            <div className="text-center p-6">
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">50,000+ Users</h3>
              <p className="text-muted-foreground">Trusted by thousands of active earners daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/support" className="hover:text-foreground">Support</Link>
          </div>
          <p>© 2024 TaskHub Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
