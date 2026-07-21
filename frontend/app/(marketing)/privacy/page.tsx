export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-3xl py-20">
      <h1 className="mb-2 text-4xl font-semibold tracking-tight">
        Privacy Policy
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
            1. Introduction
          </h2>
          <p>
            This Privacy Policy explains how DocIntel ("we," "us") collects,
            uses, and protects your information when you use our Service.
            By using DocIntel, you agree to the practices described here.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            2. Information We Collect
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>
              <strong className="text-foreground">Account information:</strong>{" "}
              your email address, and if you sign in with Google, your name
              and profile picture as provided by Google.
            </li>
            <li>
              <strong className="text-foreground">Uploaded documents:</strong>{" "}
              the files you upload (PDF, DOCX, TXT), along with the text
              extracted from them.
            </li>
            <li>
              <strong className="text-foreground">Usage data:</strong> basic
              metadata about your documents (filename, size, upload date,
              processing status) and the questions you ask.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            3. How We Use Your Information
          </h2>
          <p>We use your information solely to:</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Provide the core Service — processing your documents and answering your questions</li>
            <li>Maintain your account and enforce plan limits</li>
            <li>Respond to support requests</li>
          </ul>
          <p className="mt-2">
            We do not use your uploaded documents to train AI models, and we
            do not sell your data to third parties.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            4. Third-Party Services
          </h2>
          <p>
            To provide the Service, we share limited data with the
            following third parties, solely for the purpose of operating
            DocIntel:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>
              <strong className="text-foreground">Supabase:</strong> hosts
              our database and handles authentication. Your account
              credentials, uploaded document metadata, and extracted text
              are stored here.
            </li>
            <li>
              <strong className="text-foreground">Google Gemini API:</strong>{" "}
              processes relevant excerpts of your document text to generate
              answers to your questions. Google's own data handling terms
              apply to this processing.
            </li>
            <li>
              <strong className="text-foreground">Google OAuth:</strong> if
              you choose to sign in with Google, Google provides us with
              your basic profile information.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            5. Data Retention
          </h2>
          <p>
            We retain your documents and account data for as long as your
            account remains active. You can delete individual documents at
            any time from your Library, or permanently delete your entire
            account and all associated data from your Settings page. Account
            deletion is immediate and cannot be undone.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            6. Data Security
          </h2>
          <p>
            We use industry-standard practices to protect your data,
            including encrypted connections and access controls that
            restrict your documents to your own account. However, no method
            of transmission or storage is 100% secure, and we cannot
            guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            7. Cookies
          </h2>
          <p>
            We use essential cookies to manage your login session. We do
            not use tracking or advertising cookies.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            8. Your Rights
          </h2>
          <p>
            You can access, update, or delete your account data at any time
            through your Settings page. If you have questions about your
            data or wish to make a request outside of what's available in
            Settings, contact us using the details below.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            9. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Continued
            use of the Service after changes are posted constitutes
            acceptance of the revised policy.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            10. Contact
          </h2>
          <p>
            Questions about this Privacy Policy can be sent to{" "}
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
