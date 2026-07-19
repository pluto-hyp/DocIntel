"use client"

import { useEffect, useRef, useState } from "react"
import { useParams } from "next/navigation"
import { fetchDocument, sendChatMessage, type ChatSource, type DocumentRecord } from "@/lib/api"
import ReactMarkdown from "react-markdown"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { FileText, Send, User, Sparkles } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
  sources?: ChatSource[]
}

export default function ChatPage() {
  const params = useParams<{ id: string }>()
  const documentId = params.id

  const [document, setDocument] = useState<DocumentRecord | null>(null)
  const [loadingDoc, setLoadingDoc] = useState(true)
  const [docError, setDocError] = useState<string | null>(null)

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const [chatError, setChatError] = useState<string | null>(null)

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchDocument(documentId)
      .then(setDocument)
      .catch((err) => setDocError(err instanceof Error ? err.message : "Document not found"))
      .finally(() => setLoadingDoc(false))
  }, [documentId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    const question = input.trim()
    if (!question || sending) return

    setMessages((prev) => [...prev, { role: "user", content: question }])
    setInput("")
    setSending(true)
    setChatError(null)

    try {
      const result = await sendChatMessage(documentId, question)
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.answer, sources: result.sources },
      ])
    } catch (err) {
      setChatError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (loadingDoc) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-full w-full rounded-xl" />
      </div>
    )
  }

  if (docError || !document) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="font-medium">Document not found</p>
        <p className="text-sm text-muted-foreground">{docError}</p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center gap-2 border-b px-6 py-4">
        <FileText className="size-5 text-muted-foreground" />
        <h1 className="truncate font-medium">{document.original_filename}</h1>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
        {messages.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
            <Sparkles className="size-8" />
            <p>Ask a question about this document to get started.</p>
          </div>
        )}

        {messages.map((message, i) => (
          <div
            key={i}
            className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "assistant" && (
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent">
                <Sparkles className="size-4" />
              </div>
            )}
            <div
              className={`max-w-[75%] rounded-lg px-4 py-3 ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              <div className="text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                <ReactMarkdown
                    components={{
                    p: ({ children }) => <p className="mb-2 leading-relaxed">{children}</p>,
                    ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 pl-5">{children}</ul>,
                    ol: ({ children }) => <ol className="mb-2 list-decimal space-y-1 pl-5">{children}</ol>,
                    li: ({ children }) => <li>{children}</li>,
                    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                    code: ({ children }) => (
                        <code className="rounded bg-background/50 px-1 py-0.5 text-xs">{children}</code>
                    ),
                    }}
                >
                    {message.content}
                </ReactMarkdown>
              </div>
              {message.sources && message.sources.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border/50 pt-2">
                  {message.sources.map((source, j) => (
                    <Badge
                      key={j}
                      variant="outline"
                      className="cursor-help text-xs"
                      title={source.excerpt}
                    >
                      Source {j + 1} · {Math.round(source.similarity * 100)}%
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            {message.role === "user" && (
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <User className="size-4" />
              </div>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent">
              <Sparkles className="size-4" />
            </div>
            <div className="rounded-lg bg-muted px-4 py-3">
              <p className="text-sm text-muted-foreground">Thinking...</p>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {chatError && (
        <p className="mx-6 mb-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {chatError}
        </p>
      )}

      <div className="flex gap-2 border-t p-4">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about this document..."
          disabled={sending}
        />
        <Button onClick={handleSend} disabled={sending || !input.trim()}>
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  )
}
