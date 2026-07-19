"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { fetchDocuments, deleteDocument, type DocumentRecord } from "@/lib/api"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { FileText, Trash2, MessageSquare, Upload } from "lucide-react"

const STATUS_STYLES: Record<string, string> = {
  embedded: "bg-green-100 text-green-700 hover:bg-green-100",
  uploaded: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
  failed: "bg-red-100 text-red-700 hover:bg-red-100",
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function LibraryPage() {
  const router = useRouter()
  const [documents, setDocuments] = useState<DocumentRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const loadDocuments = async () => {
    try {
      setError(null)
      const docs = await fetchDocuments()
      setDocuments(docs)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load documents")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDocuments()
  }, [])

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await deleteDocument(id)
      setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete document")
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h1 className="text-2xl font-semibold">Library</h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 w-full rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h1 className="text-2xl font-semibold">Library</h1>
        <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
        <Button onClick={loadDocuments} variant="outline" className="w-fit">
          Try again
        </Button>
      </div>
    )
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <FileText className="size-12 text-muted-foreground" />
        <div>
          <h1 className="text-xl font-semibold">No documents yet</h1>
          <p className="text-muted-foreground">
            Upload your first document to start asking questions.
          </p>
        </div>
        <Button onClick={() => router.push("/upload")}>
          <Upload className="size-4" />
          Upload a document
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Library</h1>
        <Button onClick={() => router.push("/upload")}>
          <Upload className="size-4" />
          Upload
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc) => (
          <Card key={doc.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-start justify-between gap-2">
              <div className="flex items-center gap-2 overflow-hidden">
                <FileText className="size-5 shrink-0 text-muted-foreground" />
                <span className="truncate font-medium" title={doc.original_filename}>
                  {doc.original_filename}
                </span>
              </div>
              <Badge className={STATUS_STYLES[doc.status] ?? ""} variant="secondary">
                {doc.status}
              </Badge>
            </CardHeader>
            <CardContent className="flex-1 text-sm text-muted-foreground">
              <p>{formatSize(doc.size_bytes)} · {doc.extension.replace(".", "").toUpperCase()}</p>
              <p>{new Date(doc.uploaded_at).toLocaleDateString()}</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button
                size="sm"
                className="flex-1"
                disabled={doc.status !== "embedded"}
                onClick={() => router.push(`/chat/${doc.id}`)}
              >
                <MessageSquare className="size-4" />
                Chat
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={deletingId === doc.id}
                onClick={() => handleDelete(doc.id)}
              >
                <Trash2 className="size-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
