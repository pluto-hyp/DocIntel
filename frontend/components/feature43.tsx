import {
  FileText,
  Search,
  ShieldCheck,
  Quote,
  Zap,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface FeatureIconListItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
  href?: string;
}
interface Button {
  text: string;
  url: string;
  icon?: React.ReactNode;
}
interface Buttons {
  primary?: Button;
  secondary?: Button;
}

interface FeatureIconListProps {
  heading: string;
  features?: FeatureIconListItem[];
  buttons?: Buttons;
  className?: string;
}

interface Feature43Props extends FeatureIconListProps {}
type Props = Partial<Feature43Props>;

const defaultProps: Feature43Props = {
  heading: "Everything you need to understand your documents",
  features: [
    {
      icon: <FileText className="size-5" />,
      title: "Any Format, One Place",
      description:
        "Upload PDFs, Word documents, or plain text files. DocIntel parses them all the same way, so you never have to think about the format.",
    },
    {
      icon: <Search className="size-5" />,
      title: "Semantic Search",
      description:
        "DocIntel finds the passages that actually answer your question by meaning, not just keyword matching — so vague or differently-worded questions still find the right answer.",
    },
    {
      icon: <ShieldCheck className="size-5" />,
      title: "Grounded Answers Only",
      description:
        "Answers are generated strictly from your uploaded content. If it's not in the document, DocIntel tells you it doesn't know instead of guessing.",
    },
    {
      icon: <Quote className="size-5" />,
      title: "Sources You Can Verify",
      description:
        "Every answer comes with the exact passages it was drawn from, so you can double-check the source yourself in one click.",
    },
    {
      icon: <Zap className="size-5" />,
      title: "Fast Retrieval",
      description:
        "Vector search pulls the most relevant chunks of your document in milliseconds, no matter how long the file is.",
    },
    {
      icon: <Lock className="size-5" />,
      title: "Private by Default",
      description:
        "Your documents are yours. Nothing you upload is used to train models or shared with anyone else.",
    },
  ],
  buttons: {
    primary: {
      text: "Upload Your First Document",
      url: "/upload",
    },
  },
};

const MAX_FEATURES = 6;

const Feature43 = (props: Props) => {
  const { heading, buttons, features, className } = {
    ...defaultProps,
    ...props,
  };
  const items = (features ?? []).slice(0, MAX_FEATURES);

  return (
    <section id="how-it-works" className={cn("py-32", className)}>
      <div className="container">
        {heading && (
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-pretty lg:text-5xl">
              {heading}
            </h2>
          </div>
        )}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((feature, i) => (
            <div key={i} className="flex flex-col">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-accent">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-medium">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
        {buttons?.primary?.url && (
          <div className="mt-16 flex justify-center">
            <Button size="lg" render={<a href={buttons.primary.url} />} nativeButton={false}>{buttons.primary.text}</Button>
          </div>
        )}
      </div>
    </section>
  );
};

export { Feature43 };
