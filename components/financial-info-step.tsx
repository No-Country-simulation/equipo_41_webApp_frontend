"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"

interface StepProps {
  data: Record<string, any>
  onNext: (data: Record<string, any>) => void
  onBack: () => void
}

export function FinancialInfoStep({ data, onNext, onBack }: StepProps) {
  const [formData, setFormData] = useState({
    annualRevenue: data.annualRevenue || "",
    monthlyRevenue: data.monthlyRevenue || "",
    monthlyExpenses: data.monthlyExpenses || "",
    existingDebt: data.existingDebt || "",
    bankName: data.bankName || "",
    accountType: data.accountType || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="annualRevenue">Ingresos anuales (MXN) *</Label>
        <Input
          id="annualRevenue"
          type="number"
          min="0"
          step="1000"
          placeholder="1,000,000"
          value={formData.annualRevenue}
          onChange={(e) => setFormData({ ...formData, annualRevenue: e.target.value })}
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="monthlyRevenue">Ingresos mensuales promedio (MXN) *</Label>
          <Input
            id="monthlyRevenue"
            type="number"
            min="0"
            step="1000"
            placeholder="100,000"
            value={formData.monthlyRevenue}
            onChange={(e) => setFormData({ ...formData, monthlyRevenue: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthlyExpenses">Gastos mensuales promedio (MXN) *</Label>
          <Input
            id="monthlyExpenses"
            type="number"
            min="0"
            step="1000"
            placeholder="80,000"
            value={formData.monthlyExpenses}
            onChange={(e) => setFormData({ ...formData, monthlyExpenses: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="existingDebt">Deuda existente (MXN)</Label>
        <Input
          id="existingDebt"
          type="number"
          min="0"
          step="1000"
          placeholder="0"
          value={formData.existingDebt}
          onChange={(e) => setFormData({ ...formData, existingDebt: e.target.value })}
        />
        <p className="text-sm text-muted-foreground">Incluye préstamos, líneas de crédito, etc.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="bankName">Banco principal *</Label>
          <Input
            id="bankName"
            placeholder="Nombre del banco"
            value={formData.bankName}
            onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="accountType">Tipo de cuenta *</Label>
          <Select
            value={formData.accountType}
            onValueChange={(value) => setFormData({ ...formData, accountType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona el tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="checking">Cuenta de cheques</SelectItem>
              <SelectItem value="savings">Cuenta de ahorros</SelectItem>
              <SelectItem value="business">Cuenta empresarial</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-between gap-3">
        <Button type="button" variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Anterior
        </Button>
        <Button type="submit">Siguiente</Button>
      </div>
    </form>
  )
}
