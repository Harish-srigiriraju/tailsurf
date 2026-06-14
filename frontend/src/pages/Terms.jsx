import { Link } from "react-router-dom";
import { Logo } from "../ui/ui/Logo";

const Terms = () => {
  const lastUpdated = "March 28, 2026";

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Logo />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-[15px] leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Agreement to Terms</h2>
            <p>By accessing or using Petreach ("Service"), operated by PETREACH LLC ("Company", "we", "us"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to all of these Terms, you must not access or use the Service. These Terms constitute a legally binding agreement between you and PETREACH LLC</p>
            <p>We reserve the right to modify these Terms at any time. We will notify you of material changes via email or through the Service at least 30 days before they take effect. Your continued use of the Service after the effective date of any changes constitutes your acceptance of the updated Terms. If you do not agree to the modified Terms, you must stop using the Service and cancel your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Description of Service</h2>
            <p>Petreach is a software-as-a-service (SaaS) platform that enables pet care professionals ("Pet Sitters") to create professional profile pages, manage requests, send invoices, and connect with pet owners ("Pet Owners"). <strong>Petreach is solely a technology platform. Petreach does not provide, offer, or deliver any pet sitting, pet walking, pet boarding, pet grooming, or any other pet care services whatsoever.</strong></p>
            <p>Petreach is not an employer, agent, joint venturer, or partner of any Pet Sitter or Pet Owner. Petreach does not supervise, direct, control, or monitor the performance of any pet care services. Any agreement for pet care services is solely between the Pet Sitter and the Pet Owner.</p>
            <p><strong>SaaS Tool — Not a Marketplace:</strong> Petreach is a self-service website building and business management tool, similar in nature to platforms like Squarespace, Linktree, or Calendly. Petreach does NOT operate as a marketplace, broker, referral service, or intermediary. Petreach does not: (a) match Pet Sitters with Pet Owners; (b) process, facilitate, or intermediate payments between users; (c) take commissions, service fees, or percentages from pet care transactions; (d) set, suggest, or control pricing for pet care services; (e) provide insurance, bonding, or guarantee programs; (f) conduct background checks, screenings, or verifications of any user; (g) mediate, arbitrate, or resolve disputes between users; or (h) endorse, recommend, or vouch for any Pet Sitter. Pet Sitters independently create their own profiles, set their own prices, manage their own schedules, and handle all client relationships directly. Petreach merely provides the software tools to do so.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Account Registration</h2>
            <p>To use certain features, you must create an account. You agree to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Provide accurate, current, and complete information during registration and keep it updated</li>
              <li>Maintain the confidentiality and security of your password and account credentials</li>
              <li>Accept full responsibility for all activities that occur under your account</li>
              <li>Notify us immediately at support@petreach.io of any unauthorized access or security breach</li>
              <li>Not share, transfer, or sell your account to any other person</li>
            </ul>
            <p className="mt-2">You must be at least 18 years old to create an account. One person may not maintain more than one account. We reserve the right to refuse service, terminate accounts, or remove content at our sole discretion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Free and Paid Plans</h2>
            <p><strong>Free Plan:</strong> Petreach offers a free tier that includes a professional profile page, service catalog, photo gallery (up to 5 photos), social media links, and a contact form. The free plan is available indefinitely at no cost. We reserve the right to modify free plan features with 30 days notice.</p>
            <p><strong>Pro Plan:</strong> The Pro plan ($29/month) includes all free features plus online request calendar, one-click invoicing, email notifications, request management, unlimited photos, and profile analytics.</p>
            <p><strong>Free Trial:</strong> New users may be eligible for a 30-day free trial of the Pro plan. You must provide valid payment information to start a trial. After the trial period, you will be automatically charged the monthly subscription fee unless you cancel before the trial ends. Cancellation during the trial period incurs no charges.</p>
            <p><strong>Billing:</strong> Subscription fees are billed monthly in advance. All payments are processed through Stripe, Inc. You authorize us to charge your payment method on file on each billing date. You are responsible for any taxes applicable to your subscription. Prices are subject to change with 30 days written notice.</p>
            <p><strong>Cancellation & Refunds:</strong> You may cancel your subscription at any time through your account settings or by contacting support@petreach.io. Cancellation takes effect at the end of the current billing period. <strong>No refunds or credits are provided for partial months, unused features, or any period of non-use.</strong></p>
            <p><strong>Failed Payments:</strong> If a payment fails, we may retry the charge and/or suspend your access to Pro features until payment is resolved. Accounts with unpaid balances may be downgraded to the Free plan.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. User Content</h2>
            <p>You retain ownership of all content you upload to Petreach, including profile information, photos, service descriptions, testimonials, and any other materials ("User Content"). By uploading User Content, you grant Petreach a non-exclusive, worldwide, royalty-free, sublicensable license to use, display, reproduce, distribute, and promote your User Content solely in connection with operating and marketing the Service.</p>
            <p>You are solely responsible for your User Content. You represent and warrant that: (a) you own or have all necessary rights, licenses, and permissions to upload and display such content; (b) your User Content does not infringe, misappropriate, or violate any third-party intellectual property, privacy, or other rights; (c) your User Content is accurate, not misleading, and does not contain false or deceptive information; and (d) your User Content does not contain any harmful, offensive, defamatory, or illegal material.</p>
            <p>We reserve the right to remove any User Content that violates these Terms or that we determine, in our sole discretion, is objectionable or harmful.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Use the Service for any unlawful, fraudulent, or malicious purpose</li>
              <li>Post false, misleading, deceptive, or fraudulent information including fake profiles, fake testimonials, or misrepresented credentials</li>
              <li>Impersonate another person, entity, or falsely claim affiliations</li>
              <li>Attempt to gain unauthorized access to any part of the Service, other accounts, or connected systems</li>
              <li>Use automated systems, bots, scrapers, or data mining tools to access the Service</li>
              <li>Interfere with, disrupt, or place an unreasonable load on the Service or its infrastructure</li>
              <li>Upload content that is harmful, threatening, abusive, harassing, defamatory, obscene, or otherwise objectionable</li>
              <li>Upload viruses, malware, or any other harmful code</li>
              <li>Use the Service to send spam, unsolicited messages, or bulk communications</li>
              <li>Collect or harvest personal information of other users without consent</li>
              <li>Circumvent, disable, or interfere with any security features of the Service</li>
              <li>Use the Service in any manner that could damage, disable, or impair the Service</li>
            </ul>
            <p className="mt-2">Violation of these provisions may result in immediate suspension or termination of your account without notice or refund.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. No Liability for Pet Care Services — IMPORTANT</h2>
            <p className="font-semibold text-gray-900">PLEASE READ THIS SECTION CAREFULLY. IT SIGNIFICANTLY AFFECTS YOUR LEGAL RIGHTS.</p>
            <p><strong>Petreach is a technology platform only.</strong> We provide software tools for Pet Sitters to create profiles and manage their business. We do not provide, supervise, control, direct, or guarantee any pet care services.</p>
            <p><strong>No Screening or Verification:</strong> Petreach does not conduct background checks, verify credentials, licenses, insurance, certifications, experience, or qualifications of any Pet Sitter. We do not verify the accuracy of any information provided by Pet Sitters on their profiles, including testimonials, reviews, qualifications, or service descriptions. Pet Owners are solely responsible for conducting their own due diligence before engaging any Pet Sitter.</p>
            <p><strong>No Guarantee of Service Quality:</strong> Petreach makes no representations or warranties regarding the quality, safety, reliability, timeliness, or legality of any pet care services offered or provided by Pet Sitters. We do not guarantee that any Pet Sitter will perform services competently, professionally, or to any particular standard.</p>
            <p><strong>No Liability for Harm to Pets or Individuals:</strong> TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, PETREACH SHALL NOT BE LIABLE FOR ANY INJURY, ILLNESS, DEATH, OR HARM TO ANY PET OR ANIMAL UNDER THE CARE OF ANY PET SITTER, regardless of whether the Pet Sitter was found through or uses the Petreach platform. This includes but is not limited to: physical injury, illness, escape, loss, emotional distress, behavioral changes, allergic reactions, poisoning, or death of any animal.</p>
            <p><strong>No Liability for Property Damage or Theft:</strong> Petreach shall not be liable for any property damage, theft, loss, burglary, vandalism, or destruction of property that occurs in connection with any pet care services, including but not limited to damage to homes, personal belongings, vehicles, yards, furniture, or any other property.</p>
            <p><strong>No Liability for Personal Injury:</strong> Petreach shall not be liable for any personal injury, bodily harm, emotional distress, or death suffered by any Pet Sitter, Pet Owner, family member, household member, guest, or any other individual in connection with pet care services arranged through or facilitated by the platform.</p>
            <p><strong>No Insurance or Bonding:</strong> Petreach does not provide insurance, bonding, or any form of financial protection for Pet Sitters, Pet Owners, pets, or property. Pet Sitters are solely responsible for obtaining their own business insurance, liability insurance, bonding, and any other required coverage. Pet Owners are solely responsible for ensuring their pets and property are adequately insured.</p>
            <p><strong>User Status:</strong> Pet Sitters on Petreach are users of the platform only. They are NOT employees, agents, representatives, or contractors of Petreach. There is no employment, agency, joint venture, partnership, or contractor relationship between Petreach and any user. Petreach does not employ, supervise, direct, or control any user in any way.</p>
            <p><strong>Disputes Between Users:</strong> Any disputes, claims, or disagreements between Pet Sitters and Pet Owners are solely between those parties. Petreach is not a party to any such disputes and has no obligation to mediate, arbitrate, or resolve them. Petreach shall not be liable for any outcome of such disputes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Pet Sitter Responsibilities</h2>
            <p>If you use Petreach as a Pet Sitter, you acknowledge and agree that:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>You are solely responsible for the quality, safety, and legality of all pet care services you provide</li>
              <li>You are responsible for obtaining all necessary licenses, permits, insurance, and bonding required by your local jurisdiction</li>
              <li>You will comply with all applicable local, state, and federal laws and regulations related to pet care, business operation, and taxation</li>
              <li>You will accurately represent your qualifications, experience, certifications, and insurance status on your profile</li>
              <li>You will not post false or misleading testimonials, reviews, or endorsements</li>
              <li>You are solely responsible for collecting and remitting all applicable taxes on your income</li>
              <li>You will maintain adequate liability insurance to cover potential claims arising from your pet care services</li>
              <li>You will have appropriate emergency procedures in place for pet medical emergencies</li>
              <li>You assume all risk and liability associated with providing pet care services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Pet Owner Responsibilities</h2>
            <p>If you use Petreach as a Pet Owner, you acknowledge and agree that:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>You are solely responsible for evaluating, selecting, and vetting any Pet Sitter you engage</li>
              <li>You should independently verify any Pet Sitter's credentials, insurance, references, and background before entrusting them with your pet(s) or access to your property</li>
              <li>You will provide accurate and complete information about your pet(s), including health conditions, behavioral issues, medications, allergies, and special needs</li>
              <li>You will disclose any known aggressive or dangerous behavior of your pet(s)</li>
              <li>You assume all risk associated with engaging a Pet Sitter found through the platform</li>
              <li>You are responsible for maintaining adequate homeowner's or renter's insurance</li>
              <li>Any agreement for services is solely between you and the Pet Sitter — Petreach is not a party</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Intellectual Property</h2>
            <p>The Service, including its design, features, source code, algorithms, graphics, logos, trademarks, and branding, is the exclusive property of PETREACH LLC and is protected by copyright, trademark, trade secret, and other intellectual property laws. You may not copy, modify, distribute, sell, lease, reverse engineer, decompile, or create derivative works of the Service without our prior written consent.</p>
            <p>The Petreach name, logo, and all related product and service names are trademarks of PETREACH LLC You may not use these marks without our prior written permission.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Disclaimer of Warranties</h2>
            <p className="font-semibold text-gray-900">THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE.</p>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, PETREACH EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT</li>
              <li>WARRANTIES THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, SECURE, OR FREE OF VIRUSES OR HARMFUL COMPONENTS</li>
              <li>WARRANTIES REGARDING THE ACCURACY, RELIABILITY, OR COMPLETENESS OF ANY CONTENT OR INFORMATION ON THE SERVICE</li>
              <li>WARRANTIES REGARDING THE QUALITY, SAFETY, OR LEGALITY OF ANY PET CARE SERVICES</li>
              <li>WARRANTIES REGARDING THE QUALIFICATIONS, BACKGROUND, IDENTITY, OR TRUSTWORTHINESS OF ANY USER</li>
              <li>WARRANTIES THAT THE SERVICE WILL MEET YOUR SPECIFIC REQUIREMENTS OR EXPECTATIONS</li>
            </ul>
            <p className="mt-2">YOU USE THE SERVICE AT YOUR OWN RISK. YOU ARE SOLELY RESPONSIBLE FOR ANY DAMAGE TO YOUR COMPUTER SYSTEM, MOBILE DEVICE, OR LOSS OF DATA RESULTING FROM YOUR USE OF THE SERVICE.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Limitation of Liability</h2>
            <p className="font-semibold text-gray-900">TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:</p>
            <p>PETREACH, ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, AFFILIATES, SUCCESSORS, AND ASSIGNS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>LOSS OF PROFITS, REVENUE, BUSINESS, OR ANTICIPATED SAVINGS</li>
              <li>LOSS OF DATA OR BUSINESS INTERRUPTION</li>
              <li>PERSONAL INJURY OR PROPERTY DAMAGE OF ANY NATURE</li>
              <li>INJURY, ILLNESS, OR DEATH OF ANY PET OR ANIMAL</li>
              <li>THEFT, BURGLARY, OR PROPERTY LOSS</li>
              <li>ANY UNAUTHORIZED ACCESS TO OR ALTERATION OF YOUR DATA</li>
              <li>ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICE</li>
              <li>ANY CLAIMS ARISING FROM PET CARE SERVICES PROVIDED BY PET SITTERS</li>
            </ul>
            <p className="mt-2">IN NO EVENT SHALL PETREACH'S TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE SERVICE EXCEED THE LESSER OF: (A) THE TOTAL AMOUNT YOU PAID TO PETREACH IN THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR (B) ONE HUNDRED U.S. DOLLARS ($100.00).</p>
            <p>THESE LIMITATIONS APPLY REGARDLESS OF THE THEORY OF LIABILITY (CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE) AND EVEN IF PETREACH HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>
            <p>SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES. IN SUCH JURISDICTIONS, OUR LIABILITY SHALL BE LIMITED TO THE MAXIMUM EXTENT PERMITTED BY LAW.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Indemnification</h2>
            <p>You agree to indemnify, defend, and hold harmless PETREACH LLC, its officers, directors, employees, agents, affiliates, successors, and assigns from and against any and all claims, demands, actions, damages, losses, costs, liabilities, and expenses (including reasonable attorneys' fees) arising out of or relating to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Your use of or inability to use the Service</li>
              <li>Your User Content or any content you submit, post, or transmit through the Service</li>
              <li>Your violation of these Terms or any applicable law or regulation</li>
              <li>Your violation of any rights of any third party</li>
              <li>Any pet care services you provide or receive through connections made on the platform</li>
              <li>Any injury, illness, death, or harm to any pet, animal, or person in connection with your use of the Service</li>
              <li>Any property damage, theft, or loss occurring in connection with pet care services</li>
              <li>Any dispute between you and another user of the Service</li>
              <li>Your negligent or willful misconduct</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">14. Assumption of Risk</h2>
            <p>BY USING THE SERVICE, YOU EXPRESSLY ACKNOWLEDGE AND AGREE THAT:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Pet care inherently involves risks including but not limited to animal bites, scratches, allergic reactions, disease transmission, pet escape, pet injury, pet illness, and pet death</li>
              <li>Property damage, theft, and personal injury are possible when allowing a third party access to your home or property</li>
              <li>Petreach has no ability to control the actions or omissions of any Pet Sitter or Pet Owner</li>
              <li>You voluntarily assume all risks associated with using the Service and engaging with other users</li>
              <li>You waive any and all claims against Petreach arising from your interactions with other users or from pet care services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">15. Software Accuracy and Uptime</h2>
            <p><strong>No Guaranteed Uptime:</strong> Petreach does not guarantee that the Service will be available at all times or that it will be uninterrupted, timely, secure, or error-free. The Service may be temporarily unavailable due to maintenance, updates, server failures, or circumstances beyond our control. Petreach shall not be liable for any losses, missed requests, scheduling errors, or business interruptions resulting from Service downtime or unavailability.</p>
            <p><strong>Scheduling and Request Accuracy:</strong> While Petreach provides calendar and request management tools, WE DO NOT GUARANTEE THE ACCURACY, RELIABILITY, OR COMPLETENESS OF ANY SCHEDULING, REQUEST, AVAILABILITY, OR CALENDAR DATA. Software bugs, synchronization delays, timezone discrepancies, or user errors may cause scheduling conflicts, double-bookings, missed appointments, or incorrect time displays. Pet Sitters are solely responsible for verifying and managing their own schedules. Petreach shall not be liable for any consequences arising from scheduling inaccuracies.</p>
            <p><strong>Data Integrity:</strong> While we take reasonable measures to protect your data, we do not guarantee that data stored on the Service will be preserved indefinitely or will not be lost. You are responsible for maintaining independent backups of important business information, client records, and financial data.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">16. Force Majeure</h2>
            <p>Petreach shall not be liable for any failure or delay in performing any obligation under these Terms if such failure or delay is caused by circumstances beyond our reasonable control, including but not limited to: acts of God, natural disasters, earthquakes, floods, hurricanes, fires, epidemics, pandemics, public health emergencies, government orders, sanctions, embargoes, war, terrorism, riots, civil unrest, labor disputes, strikes, power outages, internet or telecommunications failures, cyberattacks, distributed denial-of-service attacks, third-party service provider failures (including hosting, cloud services, payment processors, and email providers), changes in law or regulation, or any other event beyond our reasonable control ("Force Majeure Event").</p>
            <p>During a Force Majeure Event, our obligations under these Terms will be suspended for the duration of the event. If a Force Majeure Event continues for more than 60 days, either party may terminate these Terms upon written notice.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">17. User-Generated Content Disclaimer</h2>
            <p>Profiles, testimonials, service descriptions, photos, and all other content displayed on Pet Sitter profile pages are created and published solely by the Pet Sitters themselves. Petreach does not review, verify, edit, endorse, or approve any user-generated content. Petreach is not responsible for the accuracy, completeness, truthfulness, or legality of any user-generated content, including but not limited to testimonials, reviews, qualifications, certifications, insurance claims, or pricing information.</p>
            <p>Pet Owners should independently verify all information presented on Pet Sitter profiles before engaging any services. The presence of a profile on Petreach does not constitute an endorsement, recommendation, or verification by Petreach.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">18. Dispute Resolution and Arbitration</h2>
            <p><strong>Mandatory Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to these Terms or the Service shall be resolved through binding individual arbitration administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules, rather than in court, except that either party may bring claims in small claims court if eligible.</p>
            <p><strong>Class Action Waiver:</strong> YOU AND PETREACH AGREE THAT EACH PARTY MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS, CONSOLIDATED, OR REPRESENTATIVE ACTION. The arbitrator may not consolidate more than one person's claims and may not preside over any form of representative or class proceeding.</p>
            <p><strong>Opt-Out:</strong> You may opt out of the arbitration and class action waiver provisions by sending written notice to support@petreach.io within 30 days of first accepting these Terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">19. Termination</h2>
            <p>We may suspend or terminate your account immediately, without prior notice or liability, for any reason, including but not limited to violation of these Terms, suspected fraud, or conduct we deem harmful to other users or the Service.</p>
            <p>Upon termination: (a) your right to use the Service ceases immediately; (b) your profile and public content will be removed; (c) we may retain your data as required by law or for legitimate business purposes including fraud prevention and financial record-keeping; (d) any outstanding subscription fees remain due.</p>
            <p>You may delete your account at any time by contacting support@petreach.io. Account deletion does not entitle you to any refund of subscription fees.</p>
            <p>The following sections survive termination: Sections 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 20, 21, 22, and 23.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">20. Copyright and DMCA Policy</h2>
            <p>Petreach respects the intellectual property rights of others. If you believe that content on the Service infringes your copyright, you may submit a Digital Millennium Copyright Act (DMCA) takedown notice to our designated agent:</p>
            <p className="mt-2"><strong>DMCA Agent:</strong> PETREACH LLC<br /><strong>Email:</strong> dmca@petreach.io</p>
            <p className="mt-2">Your notice must include: (a) a description of the copyrighted work; (b) the URL of the infringing content; (c) your contact information; (d) a statement of good faith belief; (e) a statement under penalty of perjury that the information is accurate; and (f) your physical or electronic signature.</p>
            <p><strong>Repeat Infringers:</strong> Petreach will terminate the accounts of users who are determined to be repeat copyright infringers.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">21. Third-Party Links, Services, and Transactions</h2>
            <p>Pet Sitter profiles may contain links to third-party websites, social media accounts, payment processors, or other external services. <strong>Petreach does not control, endorse, sponsor, or assume responsibility for any third-party content, products, services, or websites.</strong> Your use of third-party services is subject to their own terms and privacy policies.</p>
            <p><strong>Transactions:</strong> Any transaction, payment, or exchange of services between a Pet Sitter and Pet Owner — whether arranged through links on a Petreach profile or otherwise — is solely between those parties. PETREACH IS NOT THE SELLER, BUYER, BROKER, OR AGENT IN ANY SUCH TRANSACTION. Petreach does not process, hold, or transfer any funds between users. Pet Sitters are solely responsible for collecting their own payments.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">22. No Obligation to Monitor</h2>
            <p>Petreach has no obligation to monitor, review, screen, or verify the accuracy, legality, quality, or appropriateness of any user-generated content, including but not limited to profile information, service descriptions, pricing, testimonials, photos, qualifications, certifications, or insurance claims. The presence of content on the Service does not imply that Petreach has reviewed or approved such content.</p>
            <p>Petreach reserves the right, but has no obligation, to remove or disable access to any content that violates these Terms or that we determine, in our sole discretion, to be harmful, offensive, or objectionable.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">23. Governing Law</h2>
            <p>These Terms are governed by and construed in accordance with the laws of the State of New Jersey, United States, without regard to its conflict of law principles. For any claims not subject to arbitration, you consent to the exclusive jurisdiction and venue of the state and federal courts located in Essex County, New Jersey.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">24. Severability</h2>
            <p>If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">25. Entire Agreement</h2>
            <p>These Terms, together with the Privacy Policy and any other legal notices or policies published by Petreach on the Service, constitute the entire agreement between you and Petreach regarding your use of the Service. These Terms supersede all prior agreements, representations, and understandings.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">26. Contact</h2>
            <p>If you have questions about these Terms, please contact us at:</p>
            <p className="mt-2">
              <strong>PETREACH LLC</strong><br />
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

export default Terms;
