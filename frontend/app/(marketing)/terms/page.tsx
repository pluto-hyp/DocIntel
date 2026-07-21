export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl py-20">
      <h1 className="mb-2 text-4xl font-semibold tracking-tight">
        Terms and Conditions
      </h1>
      <p className="mb-10 text-sm text-muted-foreground">
        Last updated: {new Date().toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <div className="flex flex-col gap-8 text-muted-foreground">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using DocIntel ("the Service"), you agree to be
            bound by these Terms and Conditions. If you do not agree to
            these terms, please do not use the Service.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            2. Description of Service
          </h2>
          <p>
            DocIntel allows users to upload documents (PDF, DOCX, TXT) and
            ask questions about their content. The Service processes
            uploaded documents using third-party AI providers to generate
            answers grounded in the document&apos;s text, along with source
            references for verification.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            3. Accounts
          </h2>
          <p>
            You must create an account to use the Service. You are
            responsible for maintaining the security of your account
            credentials and for all activity that occurs under your
            account. You must provide accurate information when creating
            your account.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            4. Acceptable Use
          </h2>
          <p>You agree not to use the Service to:</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Upload content you do not have the right to upload or share</li>
            <li>Upload malicious files or attempt to compromise the Service</li>
            <li>Attempt to reverse-engineer, scrape, or abuse the Service beyond normal use</li>
            <li>Use the Service for any unlawful purpose</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            5. Plans and Limits
          </h2>
          <p>
            The Free plan includes a limited number of document uploads per
            month, as displayed on our Pricing page. DocIntel reserves the
            right to modify plan limits, pricing, and features at any time,
            with reasonable notice to users where practical.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            6. Your Content
          </h2>
          <p>
            You retain all ownership rights to the documents you upload.
            You grant DocIntel a limited license to process, store, and
            analyze your uploaded content solely for the purpose of
            providing the Service to you. See our{" "}
            <a href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </a>{" "}
            for details on how your data is handled.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            7. Disclaimer of Warranties
          </h2>
          <p>
            The Service is provided "as is" without warranties of any kind.
            AI-generated answers may occasionally be incomplete or
            inaccurate despite our efforts to ground responses in your
            document content. You should independently verify any
            information critical to your decisions using the provided
            source references.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            8. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, DocIntel shall not be
            liable for any indirect, incidental, or consequential damages
            arising from your use of the Service.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            9. Termination
          </h2>
          <p>
            You may delete your account at any time from your Settings
            page, which will permanently remove your account and all
            associated documents. We reserve the right to suspend or
            terminate accounts that violate these terms.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            10. Changes to These Terms
          </h2>
          <p>
            We may update these Terms and Conditions from time to time. Continued
            use of the Service after changes are posted constitutes
            acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            11. Contact
          </h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a
              href="mailto:support@docintel.com"
              className="underline hover:text-foreground"
            >
              support@docintel.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
