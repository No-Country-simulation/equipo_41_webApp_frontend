import { CreditApplicationForm } from "@/components/credit-application-form"
import { Card } from "@/components/ui/card"

export default function ApplicationPage() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">Solicitud de Crédito</h1>
          <p className="text-muted-foreground">Completa los siguientes pasos para solicitar tu crédito</p>
        </div>
        <Card className="mx-auto max-w-4xl">
          <CreditApplicationForm />
        </Card>
      </div>
    </div>
  )
}
