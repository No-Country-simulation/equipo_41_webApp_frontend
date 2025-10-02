"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, FileText, Building } from "lucide-react"

interface ApplicationDetailModalProps {
  application: any
  onClose: () => void
  onStatusChange: (appId: string, newStatus: string) => void
}

export function ApplicationDetailModal({ application, onClose, onStatusChange }: ApplicationDetailModalProps) {
  const [notes, setNotes] = useState("")

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(value)
  }

  const handleApprove = () => {
    onStatusChange(application.id, "approved")
  }

  const handleReject = () => {
    onStatusChange(application.id, "rejected")
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            {application.companyName}
          </DialogTitle>
          <DialogDescription>Solicitud {application.id}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="details" className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Detalles</TabsTrigger>
            <TabsTrigger value="financial">Financiero</TabsTrigger>
            <TabsTrigger value="documents">Documentos</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Información de la Empresa</h3>
                <dl className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">RFC:</dt>
                    <dd className="font-medium text-foreground">{application.rfc}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Industria:</dt>
                    <dd className="font-medium text-foreground">{application.industry}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Años en operación:</dt>
                    <dd className="font-medium text-foreground">{application.yearsInBusiness} años</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Detalles del Crédito</h3>
                <dl className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Monto solicitado:</dt>
                    <dd className="font-sans text-lg font-bold text-foreground">
                      {formatCurrency(application.amount)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Propósito:</dt>
                    <dd className="font-medium text-foreground">{application.purpose}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Fecha de solicitud:</dt>
                    <dd className="font-medium text-foreground">
                      {new Date(application.submittedDate).toLocaleDateString("es-MX", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Información Financiera</h3>
                <dl className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Ingresos anuales:</dt>
                    <dd className="font-medium text-foreground">{formatCurrency(1200000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Ingresos mensuales:</dt>
                    <dd className="font-medium text-foreground">{formatCurrency(100000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Gastos mensuales:</dt>
                    <dd className="font-medium text-foreground">{formatCurrency(75000)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Deuda existente:</dt>
                    <dd className="font-medium text-foreground">{formatCurrency(50000)}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Análisis de Riesgo</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg bg-accent/10 p-3">
                    <span className="text-sm font-medium text-foreground">Score de Crédito</span>
                    <Badge className="bg-accent text-accent-foreground">Bueno (720)</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-accent/10 p-3">
                    <span className="text-sm font-medium text-foreground">Capacidad de Pago</span>
                    <Badge className="bg-accent text-accent-foreground">Alta</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-accent/10 p-3">
                    <span className="text-sm font-medium text-foreground">Nivel de Riesgo</span>
                    <Badge className="bg-accent text-accent-foreground">Bajo</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Documentos Cargados</h3>
                <div className="space-y-2">
                  {[
                    "Identificación Oficial",
                    "Comprobante de Domicilio",
                    "Declaración Fiscal",
                    "Estados de Cuenta",
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <span className="flex-1 text-sm font-medium text-foreground">{doc}</span>
                      <CheckCircle className="h-4 w-4 text-accent" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="notes">Notas del Revisor</Label>
            <Textarea
              id="notes"
              placeholder="Agrega notas sobre esta solicitud..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Cerrar
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              <XCircle className="mr-2 h-4 w-4" />
              Rechazar
            </Button>
            <Button onClick={handleApprove}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Aprobar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
