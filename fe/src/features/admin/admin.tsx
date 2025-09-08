import { Layout } from "@/components/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Users } from "lucide-react";
import ClientManagement from "./client-management/client-management";
import FileManagement from "./file-management/file-management";

const Admin = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative mb-8 p-8 rounded-2xl overflow-hidden">
          <div
            className="absolute inset-0 opacity-90"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div className="relative z-10 text-center text-white">
            <h1 className="text-4xl font-bold mb-4">Administrator Dashboard</h1>
            <p className="text-xl opacity-90">
              Manage files, clients, and document workflows
            </p>
          </div>
        </div>

        <Tabs defaultValue="files" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="files" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>File Management</span>
            </TabsTrigger>
            <TabsTrigger
              value="clients"
              className="flex items-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>Client Management</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="files" className="space-y-6">
            <FileManagement />
          </TabsContent>

          <TabsContent value="clients" className="space-y-6">
            <ClientManagement />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Admin;
