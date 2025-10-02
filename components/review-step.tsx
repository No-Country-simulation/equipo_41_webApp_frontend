"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"

interface StepProps {
  data: Record<string, any>
  onBack: () => void
  onSubmit: () => void
}

export function ReviewStep({ data, onBack, onSubmit }: StepProps) {
  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(Number.parseFloat(value))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Información de la Empresa</h3>
          <dl className="grid gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Nombre:</dt>
              <dd className="font-medium text-foreground">{data.companyName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">RFC:</dt>
              <dd className="font-medium text-foreground">{data.rfc}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Industria:</dt>
              <dd className="font-medium text-foreground">{data.industry}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Años en operación:</dt>
              <dd className="font-medium text-foreground">{data.yearsInBusiness}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Empleados:</dt>
              <dd className="font-medium text-foreground">{data.employees}</dd>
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
              <dd className="font-medium text-foreground">{formatCurrency(data.loanAmount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Propósito:</dt>
              <dd className="font-medium text-foreground">{data.loanPurpose}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Plazo:</dt>
              <dd className="font-medium text-foreground">{data.loanTerm} meses</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="mb-4 font-sans text-lg font-semibold text-foreground">Información Financiera</h3>
          <dl className="grid gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Ingresos anuales:</dt>
              <dd className="font-medium text-foreground">{formatCurrency(data.annualRevenue)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Ingresos mensuales:</dt>
              <dd className="font-medium text-foreground">{formatCurrency(data.monthlyRevenue)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Gastos mensuales:</dt>
              <dd className="font-medium text-foreground">{formatCurrency(data.monthlyExpenses)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Banco principal:</dt>
              <dd className="font-medium text-foreground">{data.bankName}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
        Al enviar esta solicitud, confirmas que toda la información proporcionada es correcta y aceptas nuestros
        términos y condiciones.
      </div>

      <div className="flex justify-between gap-3">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Anterior
        </Button>
        <Button onClick={onSubmit} size="lg">
          Enviar Solicitud
        </Button>
      </div>
    </div>
  )
}
