"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CompanyInfoStep } from "./steps/company-info-step"
import { CreditDetailsStep } from "./steps/credit-details-step"
import { FinancialInfoStep } from "./steps/financial-info-step"
import { ReviewStep } from "./steps/review-step"
import { CheckCircle } from "lucide-react"

const STEPS = [
  { id: 1, title: "Información de la Empresa", component: CompanyInfoStep },
  { id: 2, title: "Detalles del Crédito", component: CreditDetailsStep },
  { id: 3, title: "Información Financiera", component: FinancialInfoStep },
  { id: 4, title: "Revisión", component: ReviewStep },
]

export function CreditApplicationForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Cargar datos guardados del localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("creditApplicationData")
    const savedStep = localStorage.getItem("creditApplicationStep")
    if (savedData) {
      setFormData(JSON.parse(savedData))
    }
    if (savedStep) {
      setCurrentStep(Number.parseInt(savedStep))
    }
  }, [])

  // Guardar progreso automáticamente
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem("creditApplicationData", JSON.stringify(formData))
      localStorage.setItem("creditApplicationStep", currentStep.toString())
    }
  }, [formData, currentStep])

  const handleNext = (stepData: Record<string, any>) => {
    setFormData({ ...formData, ...stepData })
    setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = () => {
    // Aquí se enviaría la solicitud al backend
    console.log("Solicitud enviada:", formData)
    setIsSubmitted(true)
    localStorage.removeItem("creditApplicationData")
    localStorage.removeItem("creditApplicationStep")
  }

  const progress = (currentStep / STEPS.length) * 100

  if (isSubmitted) {
    return (
      <div className="p-12 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
            <CheckCircle className="h-10 w-10 text-accent" />
          </div>
        </div>
        <h2 className="mb-4 font-sans text-2xl font-bold text-foreground">¡Solicitud Enviada!</h2>
        <p className="mb-6 text-muted-foreground">
          Tu solicitud ha sido recibida. Recibirás una respuesta en un plazo máximo de 48 horas.
        </p>
        <Button onClick={() => (window.location.href = "/dashboard")}>Ir al Dashboard</Button>
      </div>
    )
  }

  const CurrentStepComponent = STEPS[currentStep - 1].component

  return (
    <div className="p-6 md:p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            Paso {currentStep} de {STEPS.length}
          </span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% completado</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Steps Navigation */}
      <div className="mb-8 hidden md:block">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex flex-1 items-center">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-sans text-sm font-semibold ${
                    step.id < currentStep
                      ? "bg-accent text-accent-foreground"
                      : step.id === currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id < currentStep ? <CheckCircle className="h-5 w-5" /> : step.id}
                </div>
                <span
                  className={`text-sm font-medium ${step.id === currentStep ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {step.title}
                </span>
              </div>
              {index < STEPS.length - 1 && <div className="mx-4 h-px flex-1 bg-border" />}
            </div>
          ))}
        </div>
      </div>

      {/* Current Step Content */}
      <div className="mb-8">
        <h2 className="mb-6 font-sans text-xl font-semibold text-foreground">{STEPS[currentStep - 1].title}</h2>
        <CurrentStepComponent
          data={formData}
          onNext={handleNext}
          onBack={handleBack}
          onSubmit={handleSubmit}
          isFirstStep={currentStep === 1}
          isLastStep={currentStep === STEPS.length}
        />
      </div>
    </div>
  )
}
