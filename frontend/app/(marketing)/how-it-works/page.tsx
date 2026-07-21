import { Upload, FileSearch, Layers, Sparkles, MessageSquare, Quote } from "lucide-react"

interface WorkflowStep {
  icon: React.ReactNode
  title: string
  description: string
}

const steps: WorkflowStep[] = [
  {
    icon: <Upload className="size-6" />,
    title: "Upload your document",
    description:
      "Drop in a PDF, DOCX, or TXT file. DocIntel reads it and extracts the full text, regardless of format.",
  },
  {
    icon: <Layers className="size-6" />,
    title: "We split it into chunks",
    description:
      "Your document is broken into smaller, overlapping pieces of text — small enough to search precisely, large enough to keep context intact.",
  },
  {
    icon: <Sparkles className="size-6" />,
    title: "Each chunk becomes a vector",
    description:
      "Every chunk is converted into a numerical representation of its meaning, so the system can compare ideas, not just keywords.",
  },
  {
    icon: <MessageSquare className="size-6" />,
    title: "Ask any question",
    description:
      "Type a question about the document, in plain language, the same way you'd ask a person who read it.",
  },
  {
    icon: <FileSearch className="size-6" />,
    title: "We find the most relevant passages",
    description:
      "Your question is compared against every chunk to surface the handful of passages most likely to contain the answer.",
  },
  {
    icon: <Quote className="size-6" />,
    title: "You get an answer, with sources",
    description:
      "An answer is generated strictly from those passages — never guessed — and every response links back to the exact text it came from.",
  },
]

export default function HowItWorksPage() {
  return (
    <section className="py-32">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-semibold tracking-tight lg:text-5xl">
            How DocIntel Works
          </h1>
          <p className="mt-4 text-muted-foreground lg:text-lg">
            From uploaded file to grounded answer, step by step.
          </p>
        </div>

        <div className="flex flex-col gap-10">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-foreground">
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className="mt-2 w-px flex-1 bg-border" />
                )}
              </div>
              <div className="pb-2">
                <p className="mb-1 text-sm font-medium text-muted-foreground">
                  Step {index + 1}
                </p>
                <h3 className="mb-2 text-xl font-medium">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
