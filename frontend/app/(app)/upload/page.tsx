"use client"

import { useCallback, useState } from "react"
import { useRouter } from "next/navigation"
import { uploadDocument } from "@/lib/api"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, X, CheckCircle2 } from "lucide-react"

const ALLOWED_EXTENSIONS = [".pdf", ".txt", ".docx"]
const MAX_SIZE_MB = 20

type UploadState = "idle" | "uploading" | "processing" | "done" | "error"

export default function UploadPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [state, setState] = useState<UploadState>("idle")
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [documentId, setDocumentId] = useState<string | null>(null)

  const validateAndSetFile = (selected: File) => {
    const ext = "." + selected.name.split(".").pop()?.toLowerCase()
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError(`Unsupported file type. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`)
      return
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File exceeds ${MAX_SIZE_MB}MB limit`)
      return
    }
    setError(null)
    setFile(selected)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = e.dataTransfer.files?.[0]
    if (dropped) validateAndSetFile(dropped)
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) validateAndSetFile(selected)
  }

  const handleUpload = async () => {
    if (!file) return
    setState("uploading")
    setError(null)

    try {
      const result = await uploadDocument(file, (percent) => {
        setProgress(percent)
        if (percent === 100) setState("processing")
      })
      setDocumentId(result.document_id)
      setState("done")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
      setState("error")
    }
  }

  const reset = () => {
    setFile(null)
    setState("idle")
    setProgress(0)
    setError(null)
    setDocumentId(null)
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-6 p-6">
      <div className="w-full max-w-xl">
        <h1 className="mb-1 text-2xl font-semibold">Upload a Document</h1>
        <p className="mb-6 text-muted-foreground">
          PDF, DOCX, or TXT — up to {MAX_SIZE_MB}MB
        </p>

        {state === "idle" && !file && (
          <Card
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed p-12 text-center transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25"
            }`}
          >
            <Upload className="size-10 text-muted-foreground" />
            <p className="font-medium">Drag and drop your file here</p>
            <p className="text-sm text-muted-foreground">or</p>
            <Button variant="outline" render={<label htmlFor="file-input" />}>
              Browse files
            </Button>
            <input
              id="file-input"
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={handleFileInput}
              className="hidden"
            />
          </Card>
        )}

        {file && state === "idle" && (
          <Card className="flex items-center gap-3 p-4">
            <FileText className="size-8 shrink-0 text-muted-foreground" />
            <div className="flex-1 overflow-hidden">
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={reset}>
              <X className="size-4" />
            </Button>
          </Card>
        )}

        {file && state === "idle" && (
          <Button className="mt-4 w-full" onClick={handleUpload}>
            Upload and Process
          </Button>
        )}

        {(state === "uploading" || state === "processing") && (
          <Card className="flex flex-col gap-3 p-6">
            <p className="text-sm font-medium">
              {state === "uploading" ? "Uploading..." : "Processing document..."}
            </p>
            <Progress value={state === "uploading" ? progress : 100} />
            <p className="text-xs text-muted-foreground">
              {state === "processing" &&
                "Parsing, chunking, and embedding — this may take a moment for larger files."}
            </p>
          </Card>
        )}

        {state === "done" && (
          <Card className="flex flex-col items-center gap-3 p-8 text-center">
            <CheckCircle2 className="size-10 text-green-600" />
            <p className="font-medium">Document ready</p>
            <p className="text-sm text-muted-foreground">
              {file?.name} has been processed and is ready to chat with.
            </p>
            <div className="mt-2 flex gap-2">
              <Button variant="outline" onClick={reset}>
                Upload Another
              </Button>
              <Button onClick={() => router.push(`/chat/${documentId}`)}>
                Start Chatting
              </Button>
            </div>
          </Card>
        )}

        {error && (
          <p className="mt-3 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
