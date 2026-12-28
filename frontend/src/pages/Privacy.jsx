import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Logo } from "../ui/ui/Logo";

const Privacy = () => {
  const lastUpdated = "December 28, 2026";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Logo />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <Helmet>
          <title>Privacy Policy — tailsurf</title>
          <meta name="description" content="Privacy Policy for tailsurf. How we collect, use, and protect your data. CCPA/CPRA and NJ Data Privacy Act compliant." />
          <link rel="canonical" href="https://www.tailsurf.com/privacy" />
        </Helmet>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-[15px] leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>TAILSURF LLC ("Tailsurf", "we", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and SaaS platform at tailsurf.com ("Service").</p>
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
              <li><strong>Public Profile:</strong> Information you include in your pet sitter profile (name, bio, services, photos, testimonials, social links, city/state) is publicly visible at your tailsurf.com profile URL</li>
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
            <p>We retain your personal information for as long as your account is active or as needed to provide the Service. If you delete your account, we will delete or anonymize your personal data within 30 days, except: (a) financial and billing records, which are retained for 7 years as required by law; (b) anonymized usage analytics, which may be retained indefinitely; and (c) data required for fraud prevention, legal compliance, or to enforce our Terms of Service. See Section 10 for additional retention details by data category.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Cookies</h2>
            <p>We use essential cookies for authentication and session management. We do not use third-party advertising cookies. You can control cookies through your browser settings, but disabling them may affect Service functionality.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Data Breach Notification</h2>
            <p>In the event of a security breach affecting your personal information, Tailsurf will:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Investigate the breach promptly to determine its scope and impact</li>
              <li>Notify the New Jersey Division of State Police before notifying affected consumers, as required by N.J.S.A. 56:8-163</li>
              <li>Notify affected users without unreasonable delay by email and, where appropriate, through the Service</li>
              <li>Provide a description of the breach, the types of information involved, steps we are taking in response, and steps you can take to protect yourself</li>
              <li>Comply with all applicable state data breach notification laws, including but not limited to New Jersey, California, and any other state where affected users reside</li>
            </ul>
            <p className="mt-2">We maintain reasonable security measures to protect against unauthorized access to personal information, but no security system is impenetrable. We cannot guarantee the security of our systems or your data.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Your Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your account and personal data</li>
              <li><strong>Portability:</strong> Request your data in a portable format</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing emails at any time</li>
              <li><strong>Do Not Sell:</strong> We do not sell personal information (California CCPA/CPRA)</li>
            </ul>
            <p className="mt-2">To exercise these rights, contact us at info.tailsurf@gmail.com. We will respond within 30 days.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. California Privacy Rights (CCPA/CPRA)</h2>
            <p>If you are a California resident, you have the following rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA):</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Right to Know:</strong> You may request that we disclose the categories and specific pieces of personal information we have collected about you, the categories of sources, the business purposes for collection, and the categories of third parties with whom we share it</li>
              <li><strong>Right to Delete:</strong> You may request deletion of personal information we have collected from or about you, subject to certain exceptions</li>
              <li><strong>Right to Correct:</strong> You may request correction of inaccurate personal information</li>
              <li><strong>Right to Opt Out of Sale or Sharing:</strong> We do not sell your personal information. We do not share your personal information for cross-context behavioral advertising</li>
              <li><strong>Right to Limit Use of Sensitive Personal Information:</strong> We use sensitive personal information (such as email address and account credentials) only as necessary to provide the Service</li>
              <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your privacy rights</li>
            </ul>
            <p className="mt-2"><strong>Categories of Information Collected:</strong> Identifiers (name, email, phone); commercial information (subscription history); internet activity (usage data, device info); geolocation (city/state from profile); professional information (pet sitter credentials); and visual information (profile photos).</p>
            <p><strong>Retention:</strong> We retain personal information for as long as your account is active, plus 30 days after deletion request. Financial records are retained for 7 years as required by law. Usage analytics are retained in anonymized form indefinitely.</p>
            <p><strong>Authorized Agents:</strong> You may designate an authorized agent to submit privacy requests on your behalf. The agent must provide proof of authorization, and we may verify your identity directly.</p>
            <p>To exercise these rights, contact us at info.tailsurf@gmail.com. We will respond within 45 days (extendable by 45 days with notice).</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. New Jersey Privacy Rights</h2>
            <p>If you are a New Jersey resident, you have rights under the New Jersey Data Privacy Act (effective January 15, 2025), including:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>The right to confirm whether we are processing your personal data</li>
              <li>The right to access your personal data</li>
              <li>The right to correct inaccuracies in your personal data</li>
              <li>The right to delete your personal data</li>
              <li>The right to obtain a copy of your personal data in a portable format</li>
              <li>The right to opt out of targeted advertising, sale of personal data, and profiling</li>
            </ul>
            <p className="mt-2">To exercise these rights, contact us at info.tailsurf@gmail.com. We will respond within 45 days. If we decline a request, you may appeal by contacting us and we will respond within 60 days of receiving the appeal.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Children's Privacy</h2>
            <p>The Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will delete it promptly.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Data Controller and Processor Roles</h2>
            <p><strong>Tailsurf as Controller:</strong> When we collect data for our own purposes — such as account management, analytics, product improvement, and Service operation — Tailsurf acts as the data controller.</p>
            <p><strong>Tailsurf as Processor:</strong> When Pet Sitters use Tailsurf tools to collect information from Pet Owners (through contact forms, request calendars, or profile interactions), Tailsurf acts as a data processor on behalf of the Pet Sitter. The Pet Sitter is the data controller for that information and is responsible for handling it in compliance with applicable privacy laws.</p>
            <p>If you are a Pet Owner who has submitted information through a Pet Sitter's Tailsurf profile, please contact the Pet Sitter directly regarding how they handle your personal information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">14. Third-Party Links</h2>
            <p>The Service may contain links to third-party websites (e.g., Instagram, Facebook, TikTok). We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">15. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of material changes by email or through the Service. The "Last updated" date at the top reflects the most recent revision.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">16. Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
            <p className="mt-2">
              <strong>Email:</strong> info.tailsurf@gmail.com<br />
              <strong>Website:</strong> tailsurf.com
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
