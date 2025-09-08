import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  FileText,
  Users,
  Settings,
  Home,
  Shield,
  UserCheck,
} from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SafeSign Hub
              </span>
            </Link>

            <nav className="flex items-center space-x-2">
              <Button
                variant={location.pathname === "/" ? "default" : "ghost"}
                asChild
              >
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Link>
              </Button>

              <Button
                variant={location.pathname === "/admin" ? "default" : "ghost"}
                asChild
              >
                <Link to="/admin">
                  <Settings className="h-4 w-4 mr-2" />
                  Admin Portal
                </Link>
              </Button>

              <Button
                variant={location.pathname === "/client" ? "default" : "ghost"}
                asChild
              >
                <Link to="/client">
                  <UserCheck className="h-4 w-4 mr-2" />
                  Client Portal
                </Link>
              </Button>

              <Button
                variant={location.pathname === "/auth" ? "default" : "ghost"}
                asChild
              >
                <Link to="/auth">
                  <UserCheck className="h-4 w-4 mr-2" />
                  Sign In
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t bg-card/30 mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>
              &copy; 2024 SafeSign Hub. Professional Document Management &
              Digital Signatures.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
