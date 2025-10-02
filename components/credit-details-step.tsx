"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"

interface StepProps {
  data: Record<string, any>
  onNext: (data: Record<string, any>) => void
  onBack: () => void
}

export function CreditDetailsStep({ data, onNext, onBack }: StepProps) {
  const [formData, setFormData] = useState({
    loanAmount: data.loanAmount || "",
    loanPurpose: data.loanPurpose || "",
    loanTerm: data.loanTerm || "",
    purposeDescription: data.purposeDescription || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="loanAmount">Monto solicitado (MXN) *</Label>
        <Input
          id="loanAmount"
          type="number"
          min="10000"
          step="1000"
          placeholder="500,000"
          value={formData.loanAmount}
          onChange={(e) => setFormData({ ...formData, loanAmount: e.target.value })}
          required
        />
        <p className="text-sm text-muted-foreground">Monto mínimo: $10,000 MXN</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="loanPurpose">Propósito del crédito *</Label>
        <Select
          value={formData.loanPurpose}
          onValueChange={(value) => setFormData({ ...formData, loanPurpose: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecciona el propósito" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="working-capital">Capital de trabajo</SelectItem>
            <SelectItem value="equipment">Compra de equipo</SelectItem>
            <SelectItem value="expansion">Expansión del negocio</SelectItem>
            <SelectItem value="inventory">Inventario</SelectItem>
            <SelectItem value="renovation">Renovación</SelectItem>
            <SelectItem value="other">Otro</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="loanTerm">Plazo del crédito *</Label>
        <Select value={formData.loanTerm} onValueChange={(value) => setFormData({ ...formData, loanTerm: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona el plazo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="6">6 meses</SelectItem>
            <SelectItem value="12">12 meses</SelectItem>
            <SelectItem value="18">18 meses</SelectItem>
            <SelectItem value="24">24 meses</SelectItem>
            <SelectItem value="36">36 meses</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="purposeDescription">Descripción detallada del uso del crédito *</Label>
        <Textarea
          id="purposeDescription"
          value={formData.purposeDescription}
          onChange={(e) => setFormData({ ...formData, purposeDescription: e.target.value })}
          rows={4}
          placeholder="Describe cómo utilizarás el crédito y cómo beneficiará a tu empresa..."
          required
        />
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
