import { DocumentUpload } from "@/components/document-upload"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Dashboard
        </Link>
        <div className="mb-8">
          <h1 className="mb-2 font-sans text-3xl font-bold text-foreground">Carga de Documentos</h1>
          <p className="text-muted-foreground">Sube los documentos requeridos para completar tu solicitud</p>
        </div>
        <Card className="mx-auto max-w-4xl">
          <DocumentUpload />
        </Card>
      </div>
    </div>
  )
}
