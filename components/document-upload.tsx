"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { FileUploadZone } from "./file-upload-zone"
import { SignatureCanvas } from "./signature-canvas"
import { CheckCircle, FileText, AlertCircle, Upload } from "lucide-react"

const REQUIRED_DOCUMENTS = [
  {
    id: "id",
    title: "Identificación Oficial",
    description: "INE, pasaporte o cédula profesional",
    required: true,
  },
  {
    id: "proof-address",
    title: "Comprobante de Domicilio",
    description: "No mayor a 3 meses",
    required: true,
  },
  {
    id: "tax-return",
    title: "Declaración Fiscal",
    description: "Última declaración anual",
    required: true,
  },
  {
    id: "bank-statements",
    title: "Estados de Cuenta",
    description: "Últimos 3 meses",
    required: true,
  },
  {
    id: "business-license",
    title: "Licencia de Negocio",
    description: "Registro mercantil o acta constitutiva",
    required: false,
  },
]

export function DocumentUpload() {
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, File>>({})
  const [signature, setSignature] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const requiredDocsCount = REQUIRED_DOCUMENTS.filter((doc) => doc.required).length
  const uploadedRequiredCount = REQUIRED_DOCUMENTS.filter((doc) => doc.required && uploadedDocs[doc.id]).length
  const progress = ((uploadedRequiredCount + (signature ? 1 : 0)) / (requiredDocsCount + 1)) * 100

  const handleFileUpload = (docId: string, file: File) => {
    setUploadedDocs({ ...uploadedDocs, [docId]: file })
  }

  const handleRemoveFile = (docId: string) => {
    const newDocs = { ...uploadedDocs }
    delete newDocs[docId]
    setUploadedDocs(newDocs)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false)
      setIsComplete(true)
    }, 2000)
  }

  const canSubmit = uploadedRequiredCount === requiredDocsCount && signature

  if (isComplete) {
    return (
      <div className="p-12 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
            <CheckCircle className="h-10 w-10 text-accent" />
          </div>
        </div>
        <h2 className="mb-4 font-sans text-2xl font-bold text-foreground">¡Documentos Enviados!</h2>
        <p className="mb-6 text-muted-foreground">
          Tus documentos han sido recibidos y están siendo revisados. Te notificaremos cuando se complete la
          verificación.
        </p>
        <Button onClick={() => (window.location.href = "/dashboard")}>Ir al Dashboard</Button>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Progreso de carga</span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% completado</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Los documentos deben estar en formato PDF, JPG o PNG y no exceder 5MB por archivo.
        </AlertDescription>
      </Alert>

      <div className="mb-8 space-y-4">
        <h2 className="font-sans text-xl font-semibold text-foreground">Documentos Requeridos</h2>
        {REQUIRED_DOCUMENTS.map((doc) => (
          <Card key={doc.id}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  {uploadedDocs[doc.id] ? (
                    <CheckCircle className="h-5 w-5 text-accent" />
                  ) : (
                    <FileText className="h-5 w-5 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-sans text-base font-semibold text-foreground">{doc.title}</h3>
                    {doc.required && <span className="text-xs text-destructive">*Requerido</span>}
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">{doc.description}</p>
                  <FileUploadZone
                    docId={doc.id}
                    uploadedFile={uploadedDocs[doc.id]}
                    onFileUpload={handleFileUpload}
                    onRemoveFile={handleRemoveFile}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="mb-4 font-sans text-xl font-semibold text-foreground">Firma Digital</h2>
        <Card>
          <CardContent className="p-6">
            <SignatureCanvas signature={signature} onSignatureChange={setSignature} />
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={!canSubmit || isSubmitting} size="lg">
          {isSubmitting ? (
            <>
              <Upload className="mr-2 h-5 w-5 animate-pulse" />
              Enviando...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-5 w-5" />
              Enviar Documentos
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
