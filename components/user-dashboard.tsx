"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Upload, Clock, CheckCircle, XCircle, AlertCircle, LogOut, Plus, DollarSign } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Datos de ejemplo
const MOCK_APPLICATIONS = [
  {
    id: "APP-001",
    amount: 500000,
    purpose: "Capital de trabajo",
    status: "in-review",
    submittedDate: "2025-01-15",
    progress: 75,
  },
  {
    id: "APP-002",
    amount: 250000,
    purpose: "Compra de equipo",
    status: "approved",
    submittedDate: "2024-12-20",
    approvedDate: "2024-12-22",
    progress: 100,
  },
]

const STATUS_CONFIG = {
  draft: { label: "Borrador", color: "bg-muted text-muted-foreground", icon: FileText },
  pending: { label: "Pendiente", color: "bg-yellow-500/10 text-yellow-700", icon: Clock },
  "in-review": { label: "En Revisión", color: "bg-blue-500/10 text-blue-700", icon: AlertCircle },
  approved: { label: "Aprobada", color: "bg-green-500/10 text-green-700", icon: CheckCircle },
  rejected: { label: "Rechazada", color: "bg-red-500/10 text-red-700", icon: XCircle },
}

export function UserDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push("/login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) {
    return null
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
      month: "long",
      day: "numeric",
    })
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
            <span className="font-sans text-xl font-semibold text-foreground">CreditoPYME</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user.companyName || user.email}</p>
              <p className="text-xs text-muted-foreground">Panel de Usuario</p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">
            Bienvenido, {user.companyName || "Usuario"}
          </h1>
          <p className="text-muted-foreground">Gestiona tus solicitudes de crédito y revisa su estado</p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Solicitudes Activas</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">
                    {MOCK_APPLICATIONS.filter((app) => app.status === "in-review" || app.status === "pending").length}
                  </p>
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
                  <p className="text-sm text-muted-foreground">Créditos Aprobados</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">
                    {MOCK_APPLICATIONS.filter((app) => app.status === "approved").length}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monto Total Solicitado</p>
                  <p className="mt-1 font-sans text-2xl font-bold text-foreground">
                    {formatCurrency(MOCK_APPLICATIONS.reduce((sum, app) => sum + app.amount, 0))}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <Card className="border-2 border-dashed border-primary/50 bg-primary/5">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <Plus className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 font-sans text-lg font-semibold text-foreground">Nueva Solicitud</h3>
                <p className="text-sm text-muted-foreground">Inicia una nueva solicitud de crédito</p>
              </div>
              <Button asChild>
                <Link href="/solicitud">Comenzar</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-dashed border-accent/50 bg-accent/5">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                <Upload className="h-6 w-6 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 font-sans text-lg font-semibold text-foreground">Cargar Documentos</h3>
                <p className="text-sm text-muted-foreground">Sube los documentos requeridos</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/documentos">Subir</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <div>
          <h2 className="mb-4 font-sans text-2xl font-semibold text-foreground">Mis Solicitudes</h2>
          <div className="space-y-4">
            {MOCK_APPLICATIONS.map((application) => {
              const statusConfig = STATUS_CONFIG[application.status as keyof typeof STATUS_CONFIG]
              const StatusIcon = statusConfig.icon

              return (
                <Card key={application.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="mb-2 flex items-center gap-2">
                          <span>{application.id}</span>
                          <Badge className={statusConfig.color}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {statusConfig.label}
                          </Badge>
                        </CardTitle>
                        <CardDescription>Enviada el {formatDate(application.submittedDate)}</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-2xl font-bold text-foreground">
                          {formatCurrency(application.amount)}
                        </p>
                        <p className="text-sm text-muted-foreground">{application.purpose}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progreso de revisión</span>
                          <span className="font-medium text-foreground">{application.progress}%</span>
                        </div>
                        <Progress value={application.progress} className="h-2" />
                      </div>
                      {application.status === "approved" && application.approvedDate && (
                        <div className="rounded-lg bg-accent/10 p-3 text-sm">
                          <p className="font-medium text-accent">Aprobada el {formatDate(application.approvedDate)}</p>
                          <p className="text-muted-foreground">El monto será depositado en 2-3 días hábiles</p>
                        </div>
                      )}
                      {application.status === "in-review" && (
                        <div className="rounded-lg bg-blue-500/10 p-3 text-sm">
                          <p className="font-medium text-blue-700">Tu solicitud está siendo revisada</p>
                          <p className="text-muted-foreground">Recibirás una respuesta en las próximas 48 horas</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
