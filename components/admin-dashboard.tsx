"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Clock, CheckCircle, XCircle, AlertCircle, LogOut, Search, Filter, DollarSign } from "lucide-react"
import { useRouter } from "next/navigation"
import { ApplicationDetailModal } from "./application-detail-modal"

// Datos de ejemplo
const MOCK_APPLICATIONS = [
  {
    id: "APP-001",
    companyName: "Tech Solutions SA",
    rfc: "TSO123456ABC",
    amount: 500000,
    purpose: "Capital de trabajo",
    status: "in-review",
    submittedDate: "2025-01-15",
    industry: "Tecnología",
    yearsInBusiness: 5,
    assignedTo: "María García",
  },
  {
    id: "APP-002",
    companyName: "Comercial del Norte",
    rfc: "CDN987654XYZ",
    amount: 250000,
    purpose: "Compra de equipo",
    status: "pending",
    submittedDate: "2025-01-14",
    industry: "Comercio",
    yearsInBusiness: 3,
    assignedTo: null,
  },
  {
    id: "APP-003",
    companyName: "Manufactura Industrial",
    rfc: "MIN456789DEF",
    amount: 750000,
    purpose: "Expansión",
    status: "approved",
    submittedDate: "2025-01-10",
    industry: "Manufactura",
    yearsInBusiness: 8,
    assignedTo: "Carlos Ruiz",
  },
  {
    id: "APP-004",
    companyName: "Servicios Profesionales",
    rfc: "SPR321654GHI",
    amount: 150000,
    purpose: "Inventario",
    status: "rejected",
    submittedDate: "2025-01-08",
    industry: "Servicios",
    yearsInBusiness: 2,
    assignedTo: "Ana López",
  },
]

const STATUS_CONFIG = {
  pending: { label: "Pendiente", color: "bg-yellow-500/10 text-yellow-700", icon: Clock },
  "in-review": { label: "En Revisión", color: "bg-blue-500/10 text-blue-700", icon: AlertCircle },
  approved: { label: "Aprobada", color: "bg-green-500/10 text-green-700", icon: CheckCircle },
  rejected: { label: "Rechazada", color: "bg-red-500/10 text-red-700", icon: XCircle },
}

export function AdminDashboard() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedApplication, setSelectedApplication] = useState<any>(null)
  const [applications, setApplications] = useState(MOCK_APPLICATIONS)

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-MX", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.rfc.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: applications.length,
    pending: applications.filter((app) => app.status === "pending").length,
    inReview: applications.filter((app) => app.status === "in-review").length,
    approved: applications.filter((app) => app.status === "approved").length,
    totalAmount: applications.reduce((sum, app) => sum + app.amount, 0),
  }

  const handleStatusChange = (appId: string, newStatus: string) => {
    setApplications(applications.map((app) => (app.id === appId ? { ...app, status: newStatus } : app)))
    setSelectedApplication(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="font-sans text-lg font-bold text-primary-foreground">C</span>
            </div>
            <span className="font-sans text-xl font-semibold text-foreground">CreditoPYME Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">Administrador</p>
              <p className="text-xs text-muted-foreground">Panel de Control</p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Solicitudes</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">{stats.total}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">{stats.pending}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10">
                  <Clock className="h-6 w-6 text-yellow-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En Revisión</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">{stats.inReview}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                  <AlertCircle className="h-6 w-6 text-blue-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monto Total</p>
                  <p className="mt-1 font-sans text-xl font-bold text-foreground">
                    {formatCurrency(stats.totalAmount)}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <DollarSign className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por empresa, ID o RFC..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filtrar por estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los estados</SelectItem>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="in-review">En Revisión</SelectItem>
                    <SelectItem value="approved">Aprobada</SelectItem>
                    <SelectItem value="rejected">Rechazada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Applications Table */}
        <Card>
          <CardHeader>
            <CardTitle>Solicitudes de Crédito</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Propósito</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Asignado a</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((application) => {
                  const statusConfig = STATUS_CONFIG[application.status as keyof typeof STATUS_CONFIG]
                  const StatusIcon = statusConfig.icon

                  return (
                    <TableRow key={application.id}>
                      <TableCell className="font-medium">{application.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground">{application.companyName}</p>
                          <p className="text-xs text-muted-foreground">{application.rfc}</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(application.amount)}</TableCell>
                      <TableCell>{application.purpose}</TableCell>
                      <TableCell>
                        <Badge className={statusConfig.color}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {statusConfig.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(application.submittedDate)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {application.assignedTo || <span className="text-muted-foreground">Sin asignar</span>}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => setSelectedApplication(application)}>
                          Ver Detalles
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Application Detail Modal */}
      {selectedApplication && (
        <ApplicationDetailModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  )
}
