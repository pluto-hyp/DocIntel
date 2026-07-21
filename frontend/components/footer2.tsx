import Image from "next/image";

import { cn } from "@/lib/utils";

interface FooterLink {
  name: string;
  href: string;
}
interface FooterSection {
  title: string;
  links: FooterLink[];
}
interface FooterLogo {
  url: string;
  src: string;
  alt: string;
  title: string;
}

interface FooterBasicProps {
  logo?: FooterLogo;
  description?: string;
  sections?: FooterSection[];
  copyright?: string;
  legalLinks?: FooterLink[];
  className?: string;
}

interface Footer2Props extends FooterBasicProps {
  logoClassName?: string;
}
type Props = Partial<Footer2Props>;

const defaultProps: Footer2Props = {
  logo: {
    url: "/",
    src: "/logo.png",
    alt: "DocIntel logo",
    title: "DocIntel",
  },
  description:
    "Upload a document, ask it anything, get grounded answers with sources.",
  sections: [
    {
      title: "Product",
      links: [
        { name: "Upload a Document", href: "/upload" },
        { name: "Your Library", href: "/library" },
        { name: "How It Works", href: "/how-it-works" },
        { name: "Pricing", href: "#pricing" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "FAQ", href: "/faq" },
        { name: "Contact Us", href: "mailto:support@docintel.com" },
      ],
    },
    {
      title: "Connect",
      links: [
        { name: "GitHub", href: "https://github.com/pluto-hyp" },
        { name: "LinkedIn", href: "https://www.linkedin.com/in/melouich" },
        { name: "Portfolio", href: "https://elouichouanimouad.com" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} DocIntel. All rights reserved.`,
  legalLinks: [
    { name: "Terms and Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
  ],
};

const MAX_SECTIONS = 4;

const Footer2 = (props: Props) => {
  const { logo, description, sections, copyright, legalLinks, className } = {
    ...defaultProps,
    ...props,
  };

  const visibleSections = (sections ?? []).slice(0, MAX_SECTIONS);

  return (
    <section className={cn("py-32", className)}>
      <div className="container mx-auto">
        <footer>
          <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 lg:justify-start">
                <a href={logo?.url} className="flex items-center gap-2">
                  <Image
                    src={logo?.src ?? "/logo.png"}
                    alt={logo?.alt ?? "logo"}
                    width={28}
                    height={28}
                  />
                  <span className="font-semibold tracking-tight">
                    {logo?.title}
                  </span>
                </a>
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">
                {description}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
              {visibleSections.map((section, sectionIdx) => (
                <div key={sectionIdx}>
                  <h3 className="mb-4 text-sm font-semibold tracking-tight">
                    {section.title}
                  </h3>
                  <ul className="space-y-4 text-sm text-muted-foreground">
                    {section.links.map((link, linkIdx) => {
                      const isExternal = link.href.startsWith("http");
                      return (
                        <li
                          key={linkIdx}
                          className="font-medium hover:text-primary"
                        >
                          <a
                            href={link.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                          >
                            {link.name}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs font-medium text-muted-foreground md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {legalLinks?.map((link, linkIdx) => (
                <li key={linkIdx} className="underline hover:text-primary">
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { Footer2 };
