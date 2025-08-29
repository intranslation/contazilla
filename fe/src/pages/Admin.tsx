import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Upload, 
  FolderPlus, 
  Users, 
  UserPlus, 
  Mail, 
  Trash2, 
  Edit,
  Eye,
  Download,
  Send
} from "lucide-react";

const Admin = () => {
  const [files] = useState([
    { id: 1, name: "Contract_Template.pdf", folder: "Templates", size: "245 KB", date: "2024-01-15" },
    { id: 2, name: "NDA_Agreement.pdf", folder: "Legal", size: "189 KB", date: "2024-01-14" },
    { id: 3, name: "Service_Agreement.pdf", folder: "Contracts", size: "398 KB", date: "2024-01-13" },
  ]);

  const [clients] = useState([
    { id: 1, name: "John Smith", email: "john@example.com", status: "Active", documents: 3 },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", status: "Pending", documents: 1 },
    { id: 3, name: "Mike Davis", email: "mike@example.com", status: "Active", documents: 5 },
  ]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative mb-8 p-8 rounded-2xl overflow-hidden">
          <div 
            className="absolute inset-0 opacity-90"
            style={{ background: 'var(--gradient-primary)' }}
          />
          <div className="relative z-10 text-center text-white">
            <h1 className="text-4xl font-bold mb-4">Administrator Dashboard</h1>
            <p className="text-xl opacity-90">Manage files, clients, and document workflows</p>
          </div>
        </div>

        <Tabs defaultValue="files" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="files" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>File Management</span>
            </TabsTrigger>
            <TabsTrigger value="clients" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Client Management</span>
            </TabsTrigger>
          </TabsList>

          {/* File Management Tab */}
          <TabsContent value="files" className="space-y-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload Files</span>
                </CardTitle>
                <CardDescription>
                  Upload documents to organize in folders and share with clients
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="file">Select File</Label>
                  <Input id="file" type="file" />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="folder">Folder</Label>
                  <Input id="folder" placeholder="Enter folder name" />
                </div>
                <div className="flex space-x-2">
                  <Button>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload File
                  </Button>
                  <Button variant="outline">
                    <FolderPlus className="h-4 w-4 mr-2" />
                    Create Folder
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Files List */}
            <Card>
              <CardHeader>
                <CardTitle>File Library</CardTitle>
                <CardDescription>Manage your document collection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {files.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <FileText className="h-8 w-8 text-primary" />
                        <div>
                          <h4 className="font-medium">{file.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {file.folder} • {file.size} • {file.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Client Management Tab */}
          <TabsContent value="clients" className="space-y-6">
            {/* Add Client Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <UserPlus className="h-5 w-5" />
                  <span>Add New Client</span>
                </CardTitle>
                <CardDescription>
                  Add clients to share documents and manage access
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="client-name">Client Name</Label>
                    <Input id="client-name" placeholder="Enter client name" />
                  </div>
                  <div>
                    <Label htmlFor="client-email">Email Address</Label>
                    <Input id="client-email" type="email" placeholder="client@example.com" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="client-login">Login Username</Label>
                    <Input id="client-login" placeholder="Enter username" />
                  </div>
                  <div>
                    <Label htmlFor="client-password">Temporary Password</Label>
                    <Input id="client-password" type="password" placeholder="Generate password" />
                  </div>
                </div>
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Client
                </Button>
              </CardContent>
            </Card>

            {/* Clients List */}
            <Card>
              <CardHeader>
                <CardTitle>Client Directory</CardTitle>
                <CardDescription>Manage client accounts and access</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clients.map((client) => (
                    <div key={client.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{client.name}</h4>
                          <p className="text-sm text-muted-foreground">{client.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge variant={client.status === "Active" ? "default" : "secondary"}>
                          {client.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {client.documents} docs
                        </span>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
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

export default Admin;