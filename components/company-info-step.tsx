"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface StepProps {
  data: Record<string, any>
  onNext: (data: Record<string, any>) => void
  onBack: () => void
  isFirstStep: boolean
}

export function CompanyInfoStep({ data, onNext, isFirstStep }: StepProps) {
  const [formData, setFormData] = useState({
    companyName: data.companyName || "",
    rfc: data.rfc || "",
    industry: data.industry || "",
    yearsInBusiness: data.yearsInBusiness || "",
    employees: data.employees || "",
    address: data.address || "",
    city: data.city || "",
    state: data.state || "",
    postalCode: data.postalCode || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="companyName">Nombre de la Empresa *</Label>
          <Input
            id="companyName"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rfc">RFC *</Label>
          <Input
            id="rfc"
            value={formData.rfc}
            onChange={(e) => setFormData({ ...formData, rfc: e.target.value.toUpperCase() })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="industry">Industria *</Label>
          <Select value={formData.industry} onValueChange={(value) => setFormData({ ...formData, industry: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una industria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="retail">Comercio al por menor</SelectItem>
              <SelectItem value="manufacturing">Manufactura</SelectItem>
              <SelectItem value="services">Servicios</SelectItem>
              <SelectItem value="technology">Tecnología</SelectItem>
              <SelectItem value="construction">Construcción</SelectItem>
              <SelectItem value="food">Alimentos y Bebidas</SelectItem>
              <SelectItem value="other">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="yearsInBusiness">Años en operación *</Label>
          <Input
            id="yearsInBusiness"
            type="number"
            min="0"
            value={formData.yearsInBusiness}
            onChange={(e) => setFormData({ ...formData, yearsInBusiness: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="employees">Número de empleados *</Label>
        <Select value={formData.employees} onValueChange={(value) => setFormData({ ...formData, employees: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona un rango" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-10">1-10</SelectItem>
            <SelectItem value="11-50">11-50</SelectItem>
            <SelectItem value="51-100">51-100</SelectItem>
            <SelectItem value="101-250">101-250</SelectItem>
            <SelectItem value="250+">Más de 250</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Dirección *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          rows={2}
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="city">Ciudad *</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">Estado *</Label>
          <Input
            id="state"
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="postalCode">Código Postal *</Label>
          <Input
            id="postalCode"
            value={formData.postalCode}
            onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit">Siguiente</Button>
      </div>
    </form>
  )
}
