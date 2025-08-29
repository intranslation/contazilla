import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Shield, 
  FileText, 
  Users, 
  PenTool, 
  Lock, 
  CheckCircle,
  ArrowRight,
  Settings,
  UserCheck
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Document Management",
      description: "Organize, upload, and manage files in secure folder structures"
    },
    {
      icon: <PenTool className="h-8 w-8" />,
      title: "Digital Signatures",
      description: "Send documents for signature and track signing progress"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Client Management",
      description: "Manage client access and securely store sensitive information"
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: "Secure Storage",
      description: "Bank-level security for all your sensitive documents and data"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Workflow Tracking",
      description: "Track document status and signature completion in real-time"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Compliance Ready",
      description: "Meet regulatory requirements with audit trails and secure access"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-90"
          style={{ background: 'var(--gradient-hero)' }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <Shield className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h1 className="text-5xl font-bold mb-6">
            Professional Document Management
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Secure file management, digital signatures, and client collaboration 
            all in one powerful platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/admin">
                <Settings className="h-5 w-5 mr-2" />
                Admin Portal
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
              <Link to="/client">
                <UserCheck className="h-5 w-5 mr-2" />
                Client Portal
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Streamline your document workflows with our comprehensive suite of tools
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="text-primary mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Choose your portal to begin managing documents and digital signatures
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <Settings className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Administrator</CardTitle>
                  <CardDescription>
                    Manage files, clients, and workflows
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="w-full" asChild>
                    <Link to="/admin">
                      Access Admin Portal
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center">
                  <UserCheck className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Client</CardTitle>
                  <CardDescription>
                    View documents and manage signatures
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="w-full" variant="outline" asChild>
                    <Link to="/client">
                      Access Client Portal
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
