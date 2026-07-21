import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface FaqItem {
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    question: "What file types can I upload?",
    answer:
      "DocIntel currently supports PDF, DOCX, and TXT files, up to 20MB each. Support for more formats may be added in the future.",
  },
  {
    question: "How accurate are the answers?",
    answer:
      "DocIntel only answers using the content of your uploaded document. If the answer isn't in the document, it tells you it doesn't know instead of guessing — so you can trust that anything it does say is grounded in your actual file, not made up.",
  },
  {
    question: "Can I verify where an answer came from?",
    answer:
      "Yes. Every answer comes with source references pointing to the exact passages it was drawn from, so you can check the original text yourself in one click.",
  },
  {
    question: "Is there a limit on how many documents I can upload?",
    answer:
      "The Free plan includes 5 document uploads per month. The Pro plan (coming soon) will remove this limit for teams and heavier workflows.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. Your documents are only used to answer your own questions — they're never used to train models or shared with anyone else.",
  },
  {
    question: "Can I delete my documents or my account?",
    answer:
      "Yes, both are available any time from your Settings page. Deleting your account permanently removes all your uploaded documents and data — this cannot be undone.",
  },
]


export default function FaqPage() {
  return (
    <section id="faq" className="py-32">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-semibold tracking-tight lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground lg:text-lg">
            Everything you need to know about DocIntel.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
