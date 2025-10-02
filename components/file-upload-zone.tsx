"use client"

import type React from "react"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, X, FileText } from "lucide-react"

interface FileUploadZoneProps {
  docId: string
  uploadedFile?: File
  onFileUpload: (docId: string, file: File) => void
  onRemoveFile: (docId: string) => void
}

export function FileUploadZone({ docId, uploadedFile, onFileUpload, onRemoveFile }: FileUploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validar tamaño (5MB máximo)
      if (file.size > 5 * 1024 * 1024) {
        alert("El archivo no debe exceder 5MB")
        return
      }
      // Validar tipo
      const validTypes = ["application/pdf", "image/jpeg", "image/png"]
      if (!validTypes.includes(file.type)) {
        alert("Solo se permiten archivos PDF, JPG o PNG")
        return
      }
      onFileUpload(docId, file)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  if (uploadedFile) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <FileText className="h-5 w-5 text-primary" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">{uploadedFile.name}</p>
          <p className="text-xs text-muted-foreground">{formatFileSize(uploadedFile.size)}</p>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={() => onRemoveFile(docId)} className="h-8 w-8 p-0">
          <X className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-background p-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-secondary/50"
      >
        <Upload className="h-4 w-4" />
        Seleccionar archivo
      </button>
    </div>
  )
}
