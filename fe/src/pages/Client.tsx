import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Eye, 
  CheckCircle, 
  Clock, 
  PenTool,
  AlertCircle
} from "lucide-react";

const Client = () => {
  const [availableDocuments] = useState([
    { id: 1, name: "Service Agreement", type: "Contract", date: "2024-01-15", status: "Available" },
    { id: 2, name: "Privacy Policy", type: "Legal", date: "2024-01-14", status: "Available" },
    { id: 3, name: "Terms of Service", type: "Legal", date: "2024-01-13", status: "Available" },
  ]);

  const [signedDocuments] = useState([
    { id: 4, name: "Initial Contract", type: "Contract", signedDate: "2024-01-10", status: "Completed" },
    { id: 5, name: "NDA Agreement", type: "Legal", signedDate: "2024-01-08", status: "Completed" },
  ]);

  const [pendingDocuments] = useState([
    { id: 6, name: "Amendment Contract", type: "Contract", dueDate: "2024-01-20", status: "Pending" },
    { id: 7, name: "Updated Terms", type: "Legal", dueDate: "2024-01-18", status: "Urgent" },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available": return "default";
      case "Completed": return "default";
      case "Pending": return "secondary";
      case "Urgent": return "destructive";
      default: return "default";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Available": return <Eye className="h-4 w-4" />;
      case "Completed": return <CheckCircle className="h-4 w-4" />;
      case "Pending": return <Clock className="h-4 w-4" />;
      case "Urgent": return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative mb-8 p-8 rounded-2xl overflow-hidden">
          <div 
            className="absolute inset-0 opacity-90"
            style={{ background: 'var(--gradient-secondary)' }}
          />
          <div className="relative z-10 text-center text-white">
            <h1 className="text-4xl font-bold mb-4">Client Portal</h1>
            <p className="text-xl opacity-90">Access your documents and manage signatures</p>
          </div>
        </div>

        <Tabs defaultValue="available" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="available" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Available Documents</span>
            </TabsTrigger>
            <TabsTrigger value="signed" className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Signed Documents</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Pending Signatures</span>
            </TabsTrigger>
          </TabsList>

          {/* Available Documents Tab */}
          <TabsContent value="available" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Documents</CardTitle>
                <CardDescription>
                  Documents shared with you for review and potential signing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <FileText className="h-8 w-8 text-primary" />
                        <div>
                          <h4 className="font-medium">{doc.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {doc.type} • Shared on {doc.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(doc.status)}>
                          {getStatusIcon(doc.status)}
                          <span className="ml-1">{doc.status}</span>
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Signed Documents Tab */}
          <TabsContent value="signed" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Signed Documents</CardTitle>
                <CardDescription>
                  Documents you have successfully signed and completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {signedDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{doc.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {doc.type} • Signed on {doc.signedDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="default">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Completed
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pending Signatures Tab */}
          <TabsContent value="pending" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Signatures</CardTitle>
                <CardDescription>
                  Documents requiring your signature - please review and sign
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                          doc.status === "Urgent" ? "bg-red-100" : "bg-yellow-100"
                        }`}>
                          {doc.status === "Urgent" ? 
                            <AlertCircle className="h-5 w-5 text-red-600" /> : 
                            <Clock className="h-5 w-5 text-yellow-600" />
                          }
                        </div>
                        <div>
                          <h4 className="font-medium">{doc.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {doc.type} • Due {doc.dueDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(doc.status)}>
                          {getStatusIcon(doc.status)}
                          <span className="ml-1">{doc.status}</span>
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Review
                        </Button>
                        <Button>
                          <PenTool className="h-4 w-4 mr-2" />
                          Sign Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Client;