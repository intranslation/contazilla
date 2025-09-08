import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FileText,
  Upload,
  FolderPlus,
  Trash2,
  Edit,
  Eye,
  Download,
  Search,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  MoreHorizontal,
} from "lucide-react";
import FileObject from "@/domain/entities/file-object";

type SortField = "name" | "folder" | "size" | "date";
type SortDirection = "asc" | "desc";

const FileManagement = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);
  const [files] = useState<Array<FileObject>>([
    {
      id: 1,
      name: "Contract_Template.pdf",
      folder: "Modelos",
      size: "245 KB",
      date: "2024-01-15",
    },
    {
      id: 2,
      name: "NDA_Agreement.pdf",
      folder: "Jurídico",
      size: "189 KB",
      date: "2024-01-14",
    },
    {
      id: 3,
      name: "Service_Agreement.pdf",
      folder: "Contratos",
      size: "398 KB",
      date: "2024-01-13",
    },
  ]);

  // Filtering and sorting logic
  const filteredAndSortedFiles = files
    .filter((file) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        file.name.toLowerCase().includes(searchLower) ||
        file.folder.toLowerCase().includes(searchLower)
      );
    })
    .sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "folder":
          aValue = a.folder.toLowerCase();
          bValue = b.folder.toLowerCase();
          break;
        case "size":
          // Convert size to number for proper sorting (assuming KB format)
          aValue = parseFloat(a.size.replace(" KB", ""));
          bValue = parseFloat(b.size.replace(" KB", ""));
          break;
        case "date":
          aValue = new Date(a.date).getTime();
          bValue = new Date(b.date).getTime();
          break;
        default:
          aValue = a.name;
          bValue = b.name;
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />;
    }
    return sortDirection === "asc" ? (
      <ChevronUp className="h-4 w-4 text-primary" />
    ) : (
      <ChevronDown className="h-4 w-4 text-primary" />
    );
  };

  // Selection handlers
  const handleSelectAll = () => {
    if (selectedFiles.length === filteredAndSortedFiles.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(filteredAndSortedFiles.map((file) => file.id));
    }
  };

  const handleSelectFile = (fileId: number) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleBulkDelete = () => {
    console.log("Deletando arquivos:", selectedFiles);
    // Here you would implement the actual bulk delete logic
    setSelectedFiles([]);
  };

  const handleBulkDownload = () => {
    console.log("Baixando arquivos:", selectedFiles);
    // Here you would implement the actual bulk download logic
  };

  const isAllSelected =
    selectedFiles.length === filteredAndSortedFiles.length &&
    filteredAndSortedFiles.length > 0;
  const isIndeterminate =
    selectedFiles.length > 0 &&
    selectedFiles.length < filteredAndSortedFiles.length;

  const handleUploadFile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formElements = e.currentTarget.elements;
    const fileInput = formElements.namedItem("file") as HTMLInputElement;
    const folderInput = formElements.namedItem("folder") as HTMLInputElement;

    const files = fileInput?.files;

    if (!files || files.length === 0) {
      console.log("Nenhum arquivo anexado");
      return;
    }

    console.log(`${files.length} arquivo(s) anexado(s):`);
    Array.from(files).forEach((file, index) => {
      console.log(`Arquivo ${index + 1}:`, {
        name: file.name,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        type: file.type,
        lastModified: new Date(file.lastModified).toISOString(),
      });
    });

    // Close modal after successful upload
    setIsUploadModalOpen(false);
  };

  return (
    <>
      <div className="mb-6">
        <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Enviar Arquivos
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Enviar Arquivos</span>
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUploadFile} className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Envie documentos para organizá-los em pastas e compartilhar com
                clientes
              </p>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="file">Selecionar Arquivo</Label>
                <Input id="file" name="file" type="file" />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="folder">Pasta</Label>
                <Input
                  id="folder"
                  name="folder"
                  placeholder="Digite o nome da pasta"
                />
              </div>
              <div className="flex space-x-2">
                <Button type="submit">
                  <Upload className="h-4 w-4 mr-2" />
                  Enviar Arquivo
                </Button>
                <Button type="button" variant="outline">
                  <FolderPlus className="h-4 w-4 mr-2" />
                  Criar Pasta
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-end justify-between space-x-2 mt-4">
            <div className="flex flex-col gap-2">
              <CardTitle>Biblioteca de Arquivos</CardTitle>
              <CardDescription>
                Gerencie sua coleção de documentos
              </CardDescription>
            </div>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar arquivos ou pastas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            {searchTerm && (
              <Badge variant="outline" className="text-xs">
                {filteredAndSortedFiles.length} resultado(s)
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Bulk Actions Bar */}
          {selectedFiles.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 mx-4 mb-4 px-4 py-3 rounded-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedFiles.length} arquivo(s) selecionado(s)
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleBulkDownload}
                    className="border-blue-300 text-blue-700 hover:bg-blue-100"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Baixar Selecionados
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleBulkDelete}
                    className="border-red-300 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Excluir Selecionados
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedFiles([])}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-md border mx-4 mb-4">
            <Table>
              <TableHeader>
                <TableRow className="border-b">
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={isAllSelected}
                      onCheckedChange={handleSelectAll}
                      aria-label="Selecionar todos os arquivos"
                    />
                  </TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead className="font-semibold">
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                      onClick={() => handleSort("name")}
                    >
                      Nome do Arquivo
                      <span className="ml-2">{getSortIcon("name")}</span>
                    </Button>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                      onClick={() => handleSort("folder")}
                    >
                      Pasta
                      <span className="ml-2">{getSortIcon("folder")}</span>
                    </Button>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                      onClick={() => handleSort("size")}
                    >
                      Tamanho
                      <span className="ml-2">{getSortIcon("size")}</span>
                    </Button>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-semibold hover:bg-transparent"
                      onClick={() => handleSort("date")}
                    >
                      Data
                      <span className="ml-2">{getSortIcon("date")}</span>
                    </Button>
                  </TableHead>
                  <TableHead className="text-right font-semibold">
                    Ações
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedFiles.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center py-8 text-muted-foreground"
                    >
                      {searchTerm
                        ? "Nenhum arquivo encontrado para sua busca."
                        : "Nenhum arquivo disponível."}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAndSortedFiles.map((file) => (
                    <TableRow
                      key={file.id}
                      className={`hover:bg-muted/50 transition-colors border-b last:border-b-0 ${
                        selectedFiles.includes(file.id) ? "bg-blue-50" : ""
                      }`}
                    >
                      <TableCell className="p-4">
                        <Checkbox
                          checked={selectedFiles.includes(file.id)}
                          onCheckedChange={() => handleSelectFile(file.id)}
                          aria-label={`Selecionar ${file.name}`}
                        />
                      </TableCell>
                      <TableCell className="p-4">
                        <FileText className="h-6 w-6 text-primary" />
                      </TableCell>
                      <TableCell className="font-medium p-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">
                            {file.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            PDF Document
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="p-4">
                        <Badge variant="secondary" className="font-medium">
                          {file.folder}
                        </Badge>
                      </TableCell>
                      <TableCell className="p-4 text-muted-foreground font-medium">
                        {file.size}
                      </TableCell>
                      <TableCell className="p-4 text-muted-foreground font-medium">
                        {new Date(file.date).toLocaleDateString("pt-BR")}
                      </TableCell>
                      <TableCell className="text-right p-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-muted transition-colors"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">
                                Abrir menu de ações
                              </span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors">
                              <Eye className="h-4 w-4 mr-2" />
                              Visualizar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer hover:bg-green-50 hover:text-green-600 transition-colors">
                              <Download className="h-4 w-4 mr-2" />
                              Baixar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer hover:bg-yellow-50 hover:text-yellow-600 transition-colors">
                              <Edit className="h-4 w-4 mr-2" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer hover:bg-red-50 hover:text-red-600 transition-colors">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Excluir
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default FileManagement;
