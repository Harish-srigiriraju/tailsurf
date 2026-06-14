import { Link } from "react-router-dom";
import { Logo } from "../ui/ui/Logo";

const Privacy = () => {
  const lastUpdated = "March 28, 2026";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Logo />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-[15px] leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>PETREACH LLC ("Petreach", "we", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and SaaS platform at petreach.io ("Service").</p>
            <p>By using the Service, you consent to the practices described in this policy. If you do not agree, please do not use the Service.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>

            <h3 className="text-base font-semibold text-gray-800 mt-4 mb-2">Information You Provide</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Account Information:</strong> Name, email address, password when you create an account</li>
              <li><strong>Profile Information:</strong> Bio, city, state, zip code, phone number, profile photo, service catalog, pricing, testimonials, and social media links</li>
              <li><strong>Payment Information:</strong> Credit card details and billing address (processed and stored by Stripe — we do not store your full card number)</li>
              <li><strong>Communications:</strong> Messages sent through contact forms, support emails, and feedback</li>
              <li><strong>Photos:</strong> Images you upload to your profile gallery</li>
            </ul>

            <h3 className="text-base font-semibold text-gray-800 mt-4 mb-2">Information Collected Automatically</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Usage Data:</strong> Pages visited, features used, time spent on the Service</li>
              <li><strong>Device Information:</strong> Browser type, operating system, IP address, device identifiers</li>
              <li><strong>Cookies:</strong> Session cookies for authentication and preferences (see Section 7)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Provide, operate, and maintain the Service</li>
              <li>Create and display your public pet sitter profile</li>
              <li>Process requests, invoices, and payments</li>
              <li>Send transactional emails (request confirmations, invoices, account updates)</li>
              <li>Send marketing communications (with your consent; you can opt out anytime)</li>
              <li>Improve and personalize the Service</li>
              <li>Detect, prevent, and address fraud and security issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. How We Share Your Information</h2>
            <p>We do not sell your personal information. We may share information with:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Service Providers:</strong> Stripe (payments), AWS (hosting and storage), Google (authentication), and email delivery services — only as needed to operate the Service</li>
              <li><strong>Public Profile:</strong> Information you include in your pet sitter profile (name, bio, services, photos, testimonials, social links, city/state) is publicly visible at your petreach.io profile URL</li>
              <li><strong>Legal Requirements:</strong> If required by law, court order, or to protect our rights and safety</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Data Storage and Security</h2>
            <p>Your data is stored on secure servers hosted by Amazon Web Services (AWS) in the United States. We implement industry-standard security measures including:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Encryption of data in transit (HTTPS/TLS)</li>
              <li>Encrypted password storage (bcrypt hashing)</li>
              <li>JWT-based authentication tokens</li>
              <li>Regular security updates and monitoring</li>
            </ul>
            <p className="mt-2">While we strive to protect your data, no method of transmission over the Internet is 100% secure. You acknowledge this inherent risk.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Data Retention</h2>
            <p>We retain your personal information for as long as your account is active or as needed to provide the Service. If you delete your account, we will delete or anonymize your data within 30 days, except where retention is required by law or for legitimate business purposes (e.g., fraud prevention, financial records).</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Cookies</h2>
            <p>We use essential cookies for authentication and session management. We do not use third-party advertising cookies. You can control cookies through your browser settings, but disabling them may affect Service functionality.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Your Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your account and personal data</li>
              <li><strong>Portability:</strong> Request your data in a portable format</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing emails at any time</li>
              <li><strong>Do Not Sell:</strong> We do not sell personal information (California CCPA/CPRA)</li>
            </ul>
            <p className="mt-2">To exercise these rights, contact us at support@petreach.io. We will respond within 30 days.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Children's Privacy</h2>
            <p>The Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will delete it promptly.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Data Controller and Processor Roles</h2>
            <p><strong>Petreach as Controller:</strong> When we collect data for our own purposes — such as account management, analytics, product improvement, and Service operation — Petreach acts as the data controller.</p>
            <p><strong>Petreach as Processor:</strong> When Pet Sitters use Petreach tools to collect information from Pet Owners (through contact forms, request calendars, or profile interactions), Petreach acts as a data processor on behalf of the Pet Sitter. The Pet Sitter is the data controller for that information and is responsible for handling it in compliance with applicable privacy laws.</p>
            <p>If you are a Pet Owner who has submitted information through a Pet Sitter's Petreach profile, please contact the Pet Sitter directly regarding how they handle your personal information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Third-Party Links</h2>
            <p>The Service may contain links to third-party websites (e.g., Instagram, Facebook, TikTok). We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of material changes by email or through the Service. The "Last updated" date at the top reflects the most recent revision.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
            <p className="mt-2">
              <strong>Email:</strong> support@petreach.io<br />
              <strong>Website:</strong> petreach.io
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <Link to="/" className="text-[#655CBC] text-sm font-medium hover:underline">Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
