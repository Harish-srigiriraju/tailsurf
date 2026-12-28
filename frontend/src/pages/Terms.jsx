import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Logo } from "../ui/ui/Logo";

const Terms = () => {
  const lastUpdated = "December 28, 2026";

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <Logo />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <Helmet>
          <title>Terms of Service — tailsurf</title>
          <meta name="description" content="Terms of Service for tailsurf, the website builder for pet sitters. Last updated December 28, 2026." />
          <link rel="canonical" href="https://www.tailsurf.com/terms" />
        </Helmet>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none text-gray-600 text-[15px] leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Agreement to Terms</h2>
            <p>By accessing or using Tailsurf ("Service"), operated by TAILSURF LLC ("Company", "we", "us"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to all of these Terms, you must not access or use the Service. These Terms constitute a legally binding agreement between you and TAILSURF LLC</p>
            <p>We reserve the right to modify these Terms at any time. We will notify you of material changes via email or through the Service at least 30 days before they take effect. Your continued use of the Service after the effective date of any changes constitutes your acceptance of the updated Terms. If you do not agree to the modified Terms, you must stop using the Service and cancel your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Description of Service</h2>
            <p>Tailsurf is a software-as-a-service (SaaS) platform that enables pet care professionals ("Pet Sitters") to create professional profile pages, manage requests, send invoices, and connect with pet owners ("Pet Owners"). <strong>Tailsurf is solely a technology platform. Tailsurf does not provide, offer, or deliver any pet sitting, pet walking, pet boarding, pet grooming, or any other pet care services whatsoever.</strong></p>
            <p>Tailsurf is not an employer, agent, joint venturer, or partner of any Pet Sitter or Pet Owner. Tailsurf does not supervise, direct, control, or monitor the performance of any pet care services. Any agreement for pet care services is solely between the Pet Sitter and the Pet Owner.</p>
            <p><strong>SaaS Tool — Not a Marketplace:</strong> Tailsurf is a self-service website building and business management tool, similar in nature to platforms like Squarespace, Linktree, or Calendly. Tailsurf does NOT operate as a marketplace, broker, referral service, or intermediary. Tailsurf does not: (a) match Pet Sitters with Pet Owners; (b) process, facilitate, or intermediate payments between users; (c) take commissions, service fees, or percentages from pet care transactions; (d) set, suggest, or control pricing for pet care services; (e) provide insurance, bonding, or guarantee programs; (f) conduct background checks, screenings, or verifications of any user; (g) mediate, arbitrate, or resolve disputes between users; or (h) endorse, recommend, or vouch for any Pet Sitter. Pet Sitters independently create their own profiles, set their own prices, manage their own schedules, and handle all client relationships directly. Tailsurf merely provides the software tools to do so.</p>
            <p><strong>Geographic Availability:</strong> The Service is intended for use in the United States only. By using the Service, you represent that you are located in the United States. Tailsurf makes no representation that the Service is appropriate or available for use in other jurisdictions. Users who access the Service from outside the United States do so at their own risk and are responsible for compliance with their local laws.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Account Registration</h2>
            <p>To use certain features, you must create an account. You agree to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Provide accurate, current, and complete information during registration and keep it updated</li>
              <li>Maintain the confidentiality and security of your password and account credentials</li>
              <li>Accept full responsibility for all activities that occur under your account</li>
              <li>Notify us immediately at info.tailsurf@gmail.com of any unauthorized access or security breach</li>
              <li>Not share, transfer, or sell your account to any other person</li>
            </ul>
            <p className="mt-2">You must be at least 18 years old to create an account. One person may not maintain more than one account. We reserve the right to refuse service, terminate accounts, or remove content at our sole discretion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Free and Paid Plans</h2>
            <p><strong>Free Plan:</strong> Tailsurf offers a free tier that includes a professional profile page, service catalog, photo gallery (up to 5 photos), social media links, and a contact form. The free plan is available indefinitely at no cost. We reserve the right to modify free plan features with 30 days notice.</p>
            <p><strong>Pro Plan:</strong> The Pro plan ($29/month) includes all free features plus online request calendar, one-click invoicing, email notifications, request management, unlimited photos, and profile analytics.</p>
            <p><strong>Free Trial:</strong> New users may be eligible for a 30-day free trial of the Pro plan. You must provide valid payment information to start a trial. After the trial period, you will be automatically charged the monthly subscription fee unless you cancel before the trial ends. Cancellation during the trial period incurs no charges.</p>
            <p><strong>Billing:</strong> Subscription fees are billed monthly in advance. All payments are processed through Stripe, Inc. You authorize us to charge your payment method on file on each billing date. You are responsible for any taxes applicable to your subscription. Prices are subject to change with 30 days written notice.</p>
            <p><strong>Cancellation & Refunds:</strong> You may cancel your subscription at any time through your account settings or by contacting info.tailsurf@gmail.com. Cancellation takes effect at the end of the current billing period. <strong>No refunds or credits are provided for partial months, unused features, or any period of non-use.</strong></p>
            <p><strong>Failed Payments:</strong> If a payment fails, we may retry the charge and/or suspend your access to Pro features until payment is resolved. Accounts with unpaid balances may be downgraded to the Free plan.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. User Content</h2>
            <p>You retain ownership of all content you upload to Tailsurf, including profile information, photos, service descriptions, testimonials, and any other materials ("User Content"). By uploading User Content, you grant Tailsurf a non-exclusive, worldwide, royalty-free, sublicensable license to use, display, reproduce, distribute, and promote your User Content solely in connection with operating and marketing the Service.</p>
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
            <p><strong>Off-Platform Conduct:</strong> Tailsurf reserves the right to suspend or terminate accounts based on conduct outside the platform that is relevant to pet care safety, including but not limited to: criminal charges related to animal cruelty or neglect, revocation of professional licenses or permits related to animal care, credible reports of harm to animals or individuals in connection with pet care services, or any conduct that, in Tailsurf's sole judgment, poses a risk to the safety of pets, Pet Owners, or the integrity of the platform.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. No Liability for Pet Care Services — IMPORTANT</h2>
            <p className="font-semibold text-gray-900">PLEASE READ THIS SECTION CAREFULLY. IT SIGNIFICANTLY AFFECTS YOUR LEGAL RIGHTS.</p>
            <p><strong>Tailsurf is a technology platform only.</strong> We provide software tools for Pet Sitters to create profiles and manage their business. We do not provide, supervise, control, direct, or guarantee any pet care services.</p>
            <p><strong>No Screening or Verification:</strong> Tailsurf does not conduct background checks, verify credentials, licenses, insurance, certifications, experience, or qualifications of any Pet Sitter. We do not verify the accuracy of any information provided by Pet Sitters on their profiles, including testimonials, reviews, qualifications, or service descriptions. Pet Owners are solely responsible for conducting their own due diligence before engaging any Pet Sitter.</p>
            <p><strong>No Guarantee of Service Quality:</strong> Tailsurf makes no representations or warranties regarding the quality, safety, reliability, timeliness, or legality of any pet care services offered or provided by Pet Sitters. We do not guarantee that any Pet Sitter will perform services competently, professionally, or to any particular standard.</p>
            <p><strong>No Liability for Harm to Pets or Individuals:</strong> TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, TAILSURF SHALL NOT BE LIABLE FOR ANY INJURY, ILLNESS, DEATH, OR HARM TO ANY PET OR ANIMAL UNDER THE CARE OF ANY PET SITTER, regardless of whether the Pet Sitter was found through or uses the Tailsurf platform. This includes but is not limited to: physical injury, illness, escape, loss, emotional distress, behavioral changes, allergic reactions, poisoning, or death of any animal.</p>
            <p><strong>No Liability for Property Damage or Theft:</strong> Tailsurf shall not be liable for any property damage, theft, loss, burglary, vandalism, or destruction of property that occurs in connection with any pet care services, including but not limited to damage to homes, personal belongings, vehicles, yards, furniture, or any other property.</p>
            <p><strong>No Liability for Personal Injury:</strong> Tailsurf shall not be liable for any personal injury, bodily harm, emotional distress, or death suffered by any Pet Sitter, Pet Owner, family member, household member, guest, or any other individual in connection with pet care services arranged through or facilitated by the platform.</p>
            <p><strong>No Insurance or Bonding:</strong> Tailsurf does not provide insurance, bonding, or any form of financial protection for Pet Sitters, Pet Owners, pets, or property. Pet Sitters are solely responsible for obtaining their own business insurance, liability insurance, bonding, and any other required coverage. Pet Owners are solely responsible for ensuring their pets and property are adequately insured.</p>
            <p><strong>User Status:</strong> Pet Sitters on Tailsurf are users of the platform only. They are NOT employees, agents, representatives, or contractors of Tailsurf. There is no employment, agency, joint venture, partnership, or contractor relationship between Tailsurf and any user. Tailsurf does not employ, supervise, direct, or control any user in any way.</p>
            <p><strong>Disputes Between Users:</strong> Any disputes, claims, or disagreements between Pet Sitters and Pet Owners are solely between those parties. Tailsurf is not a party to any such disputes and has no obligation to mediate, arbitrate, or resolve them. Tailsurf shall not be liable for any outcome of such disputes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Pet Sitter Responsibilities</h2>
            <p>If you use Tailsurf as a Pet Sitter, you acknowledge and agree that:</p>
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
              <li>You will provide services without discrimination based on race, color, religion, sex, sexual orientation, gender identity, national origin, disability, age, or any other characteristic protected by applicable law</li>
              <li>You will independently verify the identity and background of any Pet Owner before accepting a request, providing access to your home, or entrusting them with keys or property</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Pet Owner Responsibilities</h2>
            <p>If you use Tailsurf as a Pet Owner, you acknowledge and agree that:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>You are solely responsible for evaluating, selecting, and vetting any Pet Sitter you engage</li>
              <li>You should independently verify any Pet Sitter's credentials, insurance, references, and background before entrusting them with your pet(s) or access to your property</li>
              <li>You will provide accurate and complete information about your pet(s), including health conditions, behavioral issues, medications, allergies, and special needs</li>
              <li>You will disclose any known aggressive or dangerous behavior of your pet(s)</li>
              <li>You assume all risk associated with engaging a Pet Sitter found through the platform</li>
              <li>You are responsible for maintaining adequate homeowner's or renter's insurance</li>
              <li>Any agreement for services is solely between you and the Pet Sitter — Tailsurf is not a party</li>
              <li>You must be at least 18 years old to submit a request or enter into any arrangement with a Pet Sitter</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Animal Welfare</h2>
            <p>Tailsurf has zero tolerance for animal abuse, neglect, or cruelty. You agree not to use the Service if you have been convicted of or are under investigation for animal abuse, neglect, or cruelty. Tailsurf reserves the right to immediately terminate accounts upon receiving credible reports of animal mistreatment.</p>
            <p>Tailsurf will cooperate with law enforcement, animal control, and regulatory authorities in connection with any investigation involving suspected animal abuse or neglect. Users are encouraged to report suspected animal abuse directly to local animal control or law enforcement authorities.</p>
            <p>If a Pet Sitter fails to return a pet to its owner within 72 hours after the agreed end of service without reasonable explanation, the Pet Owner should contact local authorities. Tailsurf is not responsible for locating, recovering, or returning any pet.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Prohibited and Dangerous Animals</h2>
            <p>Pet Sitters may only list services for domesticated animals that are legal to own in their jurisdiction. Users may not use the Service in connection with exotic, non-domesticated, inherently dangerous, or illegal animals, including but not limited to: venomous snakes or constrictors, primates, wolves or wolf hybrids, non-domesticated cats, alligators, or livestock.</p>
            <p>Pet Owners must disclose any history of aggressive behavior, biting, or attack training for their pet(s). Tailsurf reserves the right to remove profiles or listings involving prohibited or dangerous animals at its sole discretion.</p>
            <p>Pet Owners are solely responsible for determining whether their pet is suitable for the services they seek, including consideration of age, health, temperament, and any special needs.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Emergency Veterinary Care</h2>
            <p>Tailsurf strongly recommends that Pet Owners and Pet Sitters establish written emergency protocols before any pet care service begins. This should include emergency veterinary contact information, authorization for emergency veterinary treatment, any medical conditions or medications, and a spending limit for emergency care.</p>
            <p>Pet Owners are encouraged to provide Pet Sitters with written authorization to seek emergency veterinary care if the owner cannot be reached, including a maximum authorized expenditure.</p>
            <p><strong>Tailsurf is not an emergency response system.</strong> Scheduling and communication tools provided by the platform do not constitute emergency response capabilities. Tailsurf does not facilitate, authorize, arrange, or pay for any veterinary care. Tailsurf shall not be liable for any decisions made by Pet Sitters or Pet Owners regarding emergency veterinary care, including the decision to seek or not seek treatment.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Key and Property Access</h2>
            <p>Tailsurf does not facilitate, manage, or take any responsibility for the exchange of keys, access codes, lockboxes, garage door openers, or any other means of physical access to property between Pet Sitters and Pet Owners. Any key exchange or property access arrangement is solely between the Pet Sitter and Pet Owner.</p>
            <p>Scheduling tools and calendar requests on the platform do not grant, authorize, or imply authorization for physical access to any property. Tailsurf shall not be liable for any loss, theft, unauthorized access, property damage, or security breach arising from key exchange or property access arrangements between users.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">14. Cancellation and No-Show Disclaimer</h2>
            <p>Calendar requests submitted through the platform are requests only and do not constitute binding contracts for pet care services. Any agreement, cancellation policy, or no-show policy is solely between the Pet Sitter and Pet Owner.</p>
            <p>Tailsurf is not responsible for no-shows, cancellations, scheduling disputes, or any consequences arising from missed, changed, or cancelled appointments. Email notifications about calendar requests do not confirm service delivery or create any obligation on the part of Tailsurf.</p>
            <p>Pet Sitters are encouraged to establish and communicate their own cancellation and no-show policies directly with their clients.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">15. Vaccination and Pet Health</h2>
            <p>Tailsurf recommends that Pet Owners ensure their pets have current vaccinations as required by their local jurisdiction before engaging any pet care services. Tailsurf recommends that Pet Sitters request proof of vaccination from Pet Owners before accepting a service request.</p>
            <p><strong>Tailsurf does not verify, confirm, or guarantee the vaccination status, health condition, or medical history of any pet listed on or connected through the platform.</strong> Pet Owners are solely responsible for the health and vaccination status of their pets. Pet Sitters assume all risks associated with caring for animals whose health status they have not independently verified.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">16. Photo and Video Content</h2>
            <p><strong>Uploads by Pet Sitters:</strong> If you are a Pet Sitter, you represent and warrant that you have obtained consent from the Pet Owner before uploading photos or videos of their pet(s) to your Tailsurf profile. You may not upload photos or videos that include identifiable minors without the written consent of a parent or legal guardian.</p>
            <p><strong>Content License:</strong> By uploading photos or videos, you grant Tailsurf the license described in Section 5 (User Content). Tailsurf may use uploaded photos and videos in marketing materials, social media, and promotional content for the Service, unless you opt out by contacting info.tailsurf@gmail.com.</p>
            <p><strong>Takedown Requests:</strong> If you are a Pet Owner and your pet's photo or video appears on a Pet Sitter's profile without your consent, you may request removal by contacting info.tailsurf@gmail.com. Tailsurf will make commercially reasonable efforts to remove the content within 10 business days of receiving a valid request.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">17. Payment Disputes and Invoicing</h2>
            <p><strong>Subscription Chargebacks:</strong> If you initiate a chargeback or payment dispute for any subscription fee, your account may be immediately suspended until the dispute is resolved. You remain liable for all subscription fees during the dispute period, plus any processing costs incurred by Tailsurf.</p>
            <p><strong>Invoicing Tool Disclaimer:</strong> Tailsurf provides an invoicing tool that enables Pet Sitters to generate and send invoices to their clients. <strong>Invoices are created by Pet Sitters, not by Tailsurf.</strong> Tailsurf does not set, verify, or guarantee the accuracy of any amounts, services, or descriptions on invoices generated through the platform. Tailsurf does not process, hold, intermediate, or guarantee any payments between Pet Sitters and Pet Owners.</p>
            <p><strong>Payment Disputes Between Users:</strong> Any payment dispute between a Pet Sitter and a Pet Owner is solely between those parties. Tailsurf is not a party to any payment arrangement and has no obligation to mediate or resolve payment disputes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">18. Electronic Communications</h2>
            <p><strong>Consent to Electronic Communications:</strong> By creating an account, you consent to receive transactional electronic communications from Tailsurf, including but not limited to: account confirmations, booking request notifications, security alerts, service announcements, and account updates. These transactional communications are a necessary part of the Service and cannot be opted out of while maintaining an active account.</p>
            <p><strong>Marketing Communications:</strong> Tailsurf may send marketing communications only with your separate opt-in consent. You may unsubscribe from marketing communications at any time by clicking the unsubscribe link in any marketing email or by contacting info.tailsurf@gmail.com. Unsubscribing from marketing communications does not affect transactional communications.</p>
            <p><strong>SMS Communications:</strong> If Tailsurf offers SMS or text message notifications, you will be asked for separate consent before receiving any text messages. Standard message and data rates may apply. You may opt out of SMS communications at any time by replying STOP to any message.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">19. Intellectual Property</h2>
            <p>The Service, including its design, features, source code, algorithms, graphics, logos, trademarks, and branding, is the exclusive property of TAILSURF LLC and is protected by copyright, trademark, trade secret, and other intellectual property laws. You may not copy, modify, distribute, sell, lease, reverse engineer, decompile, or create derivative works of the Service without our prior written consent.</p>
            <p>The Tailsurf name, logo, and all related product and service names are trademarks of TAILSURF LLC You may not use these marks without our prior written permission.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">20. Disclaimer of Warranties</h2>
            <p className="font-semibold text-gray-900">THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE.</p>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, TAILSURF EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-3">21. Limitation of Liability</h2>
            <p className="font-semibold text-gray-900">TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:</p>
            <p>TAILSURF, ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, AFFILIATES, SUCCESSORS, AND ASSIGNS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:</p>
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
            <p className="mt-2">IN NO EVENT SHALL TAILSURF'S TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE SERVICE EXCEED THE LESSER OF: (A) THE TOTAL AMOUNT YOU PAID TO TAILSURF IN THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR (B) ONE HUNDRED U.S. DOLLARS ($100.00).</p>
            <p>THESE LIMITATIONS APPLY REGARDLESS OF THE THEORY OF LIABILITY (CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE) AND EVEN IF TAILSURF HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>
            <p>SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES. IN SUCH JURISDICTIONS, OUR LIABILITY SHALL BE LIMITED TO THE MAXIMUM EXTENT PERMITTED BY LAW.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">22. Indemnification</h2>
            <p>You agree to indemnify, defend, and hold harmless TAILSURF LLC, its officers, directors, employees, agents, affiliates, successors, and assigns from and against any and all claims, demands, actions, damages, losses, costs, liabilities, and expenses (including reasonable attorneys' fees) to the extent arising out of or caused by your actions, omissions, or content in connection with:</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-3">23. Assumption of Risk</h2>
            <p>BY USING THE SERVICE, YOU EXPRESSLY ACKNOWLEDGE AND AGREE THAT:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Pet care inherently involves risks including but not limited to animal bites, scratches, allergic reactions, zoonotic disease transmission (including but not limited to ringworm, leptospirosis, toxoplasmosis, rabies, and other communicable illnesses), pet escape, pet injury, pet illness, and pet death</li>
              <li>Property damage, theft, and personal injury are possible when allowing a third party access to your home or property</li>
              <li>Tailsurf has no ability to control the actions or omissions of any Pet Sitter or Pet Owner</li>
              <li>You voluntarily assume all risks associated with using the Service and engaging with other users</li>
              <li>You waive any and all claims against Tailsurf arising from your interactions with other users or from pet care services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">24. Software Accuracy and Uptime</h2>
            <p><strong>No Guaranteed Uptime:</strong> Tailsurf does not guarantee that the Service will be available at all times or that it will be uninterrupted, timely, secure, or error-free. The Service may be temporarily unavailable due to maintenance, updates, server failures, or circumstances beyond our control. Tailsurf shall not be liable for any losses, missed requests, scheduling errors, or business interruptions resulting from Service downtime or unavailability.</p>
            <p><strong>Scheduling and Request Accuracy:</strong> While Tailsurf provides calendar and request management tools, WE DO NOT GUARANTEE THE ACCURACY, RELIABILITY, OR COMPLETENESS OF ANY SCHEDULING, REQUEST, AVAILABILITY, OR CALENDAR DATA. Software bugs, synchronization delays, timezone discrepancies, or user errors may cause scheduling conflicts, double-bookings, missed appointments, or incorrect time displays. Pet Sitters are solely responsible for verifying and managing their own schedules. Tailsurf shall not be liable for any consequences arising from scheduling inaccuracies.</p>
            <p><strong>Data Integrity:</strong> While we take reasonable measures to protect your data, we do not guarantee that data stored on the Service will be preserved indefinitely or will not be lost. You are responsible for maintaining independent backups of important business information, client records, and financial data.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">25. Force Majeure</h2>
            <p>Tailsurf shall not be liable for any failure or delay in performing any obligation under these Terms if such failure or delay is caused by circumstances beyond our reasonable control, including but not limited to: acts of God, natural disasters, earthquakes, floods, hurricanes, fires, epidemics, pandemics, public health emergencies, government orders, sanctions, embargoes, war, terrorism, riots, civil unrest, labor disputes, strikes, power outages, internet or telecommunications failures, cyberattacks, distributed denial-of-service attacks, third-party service provider failures (including hosting, cloud services, payment processors, and email providers), changes in law or regulation, or any other event beyond our reasonable control ("Force Majeure Event").</p>
            <p>During a Force Majeure Event, our obligations under these Terms will be suspended for the duration of the event. If a Force Majeure Event continues for more than 60 days, either party may terminate these Terms upon written notice.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">26. User-Generated Content Disclaimer</h2>
            <p>Profiles, testimonials, service descriptions, photos, and all other content displayed on Pet Sitter profile pages are created and published solely by the Pet Sitters themselves. Tailsurf does not review, verify, edit, endorse, or approve any user-generated content. Tailsurf is not responsible for the accuracy, completeness, truthfulness, or legality of any user-generated content, including but not limited to testimonials, reviews, qualifications, certifications, insurance claims, or pricing information.</p>
            <p>Pet Owners should independently verify all information presented on Pet Sitter profiles before engaging any services. The presence of a profile on Tailsurf does not constitute an endorsement, recommendation, or verification by Tailsurf.</p>
            <p><strong>Testimonials:</strong> Testimonials displayed on Pet Sitter profiles are submitted by the Pet Sitters themselves. Tailsurf does not verify that testimonials represent genuine experiences from real customers, that the testimonial authors are real individuals, or that the described services were actually performed. Pet Owners should not rely solely on testimonials when evaluating a Pet Sitter.</p>
            <p><strong>Sitter Terms and Conditions:</strong> Pet Sitters may choose to publish their own terms and conditions on their profile pages using Tailsurf's tools. Any such sitter-created terms are the sole responsibility of the Pet Sitter who published them. Tailsurf does not review, approve, endorse, or guarantee the content, legality, or enforceability of any sitter-created terms. Any agreement governed by a Pet Sitter's own terms is solely between the Pet Sitter and the Pet Owner.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">27. Dispute Resolution and Arbitration</h2>
            <p><strong>Informal Resolution First:</strong> Before initiating arbitration, you must send a written description of your dispute to info.tailsurf@gmail.com and allow 60 days for us to attempt to resolve it informally. If we cannot resolve the dispute within 60 days, either party may initiate arbitration.</p>
            <p><strong>Mandatory Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to these Terms or the Service shall be resolved through binding individual arbitration administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules, rather than in court, except that either party may bring claims in small claims court if eligible. For claims under $10,000, arbitration shall be conducted by telephone or videoconference unless either party requests an in-person hearing. For claims of $10,000 or more, in-person hearings shall take place in Essex County, New Jersey.</p>
            <p><strong>Arbitration Fees:</strong> Filing fees shall be governed by the AAA Consumer Arbitration Rules. For non-frivolous claims, Tailsurf will pay all arbitration fees and costs in excess of $250.</p>
            <p><strong>Mass Arbitration:</strong> If 25 or more similar arbitration demands are filed against Tailsurf within a 90-day period ("Mass Filing"), the following procedures apply: (a) each side shall select 5 demands to proceed as bellwether cases, to be resolved within 120 days; (b) all remaining demands shall be stayed with no filing fees owed during the stay; (c) within 60 days after the bellwether cases conclude, the parties shall participate in a single mediation to attempt global resolution; (d) if mediation does not resolve remaining demands, claimants may proceed individually in arbitration or, at their election, in court (including on a class basis if otherwise permitted by law). The statute of limitations and any filing-fee deadlines shall be tolled during any stay.</p>
            <p><strong>Class Action Waiver:</strong> YOU AND TAILSURF AGREE THAT EACH PARTY MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS, CONSOLIDATED, OR REPRESENTATIVE ACTION, INCLUDING ANY ACTION UNDER THE PRIVATE ATTORNEY GENERAL ACT (PAGA) OR SIMILAR STATE LAW. The arbitrator may not consolidate more than one person's claims and may not preside over any form of representative or class proceeding. If this class action waiver is found unenforceable as to all claims, then this entire Section 27 shall be void and disputes shall proceed in court on an individual basis.</p>
            <p><strong>One-Year Limitation:</strong> Any claim arising out of or relating to these Terms or the Service must be filed within one (1) year after the event giving rise to the claim, or the claim is permanently barred.</p>
            <p><strong>Opt-Out:</strong> You may opt out of the arbitration and class action waiver provisions by sending written notice to info.tailsurf@gmail.com within 30 days of first accepting these Terms. The notice must include your name, email address, and a clear statement that you wish to opt out.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">28. Termination</h2>
            <p>We may suspend or terminate your account immediately, without prior notice or liability, for any reason, including but not limited to violation of these Terms, suspected fraud, or conduct we deem harmful to other users or the Service.</p>
            <p>Upon termination: (a) your right to use the Service ceases immediately; (b) your profile and public content will be removed; (c) we may retain your data as required by law or for legitimate business purposes including fraud prevention and financial record-keeping; (d) any outstanding subscription fees remain due; (e) your username and profile URL (tailsurf.com/username) will be released and may be reassigned to other users at Tailsurf's discretion. You have no right, claim, or ownership interest in any username or URL.</p>
            <p>You may delete your account at any time by contacting info.tailsurf@gmail.com. Account deletion does not entitle you to any refund of subscription fees.</p>
            <p>The following sections survive termination: Sections 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31, 32, 33, 34, and 35.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">29. Copyright and DMCA Policy</h2>
            <p>Tailsurf respects the intellectual property rights of others. If you believe that content on the Service infringes your copyright, you may submit a Digital Millennium Copyright Act (DMCA) takedown notice to our designated agent:</p>
            <p className="mt-2"><strong>DMCA Agent:</strong> TAILSURF LLC<br /><strong>Email:</strong> info.tailsurf@gmail.com</p>
            <p className="mt-2">Your notice must include: (a) a description of the copyrighted work; (b) the URL of the infringing content; (c) your contact information; (d) a statement of good faith belief; (e) a statement under penalty of perjury that the information is accurate; and (f) your physical or electronic signature.</p>
            <p><strong>Counter-Notification:</strong> If you believe your content was wrongly removed, you may send a counter-notification to info.tailsurf@gmail.com including: (a) identification of the removed content and its former location; (b) a statement under penalty of perjury that you have a good faith belief the content was removed by mistake; (c) your name, address, and phone number; (d) consent to jurisdiction of federal court in Essex County, New Jersey; and (e) your physical or electronic signature. If we receive a valid counter-notification, we will restore the content within 10-14 business days unless the original complainant files a court action.</p>
            <p><strong>Repeat Infringers:</strong> Tailsurf will terminate the accounts of users who are determined to be repeat copyright infringers.</p>
            <p><strong>Safe Harbor:</strong> Tailsurf claims protection under Section 512 of the Digital Millennium Copyright Act.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">30. Third-Party Links, Services, and Transactions</h2>
            <p>Pet Sitter profiles may contain links to third-party websites, social media accounts, payment processors, or other external services. <strong>Tailsurf does not control, endorse, sponsor, or assume responsibility for any third-party content, products, services, or websites.</strong> Your use of third-party services is subject to their own terms and privacy policies.</p>
            <p><strong>Transactions:</strong> Any transaction, payment, or exchange of services between a Pet Sitter and Pet Owner — whether arranged through links on a Tailsurf profile or otherwise — is solely between those parties. TAILSURF IS NOT THE SELLER, BUYER, BROKER, OR AGENT IN ANY SUCH TRANSACTION. Tailsurf does not process, hold, or transfer any funds between users. Pet Sitters are solely responsible for collecting their own payments.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">31. No Obligation to Monitor</h2>
            <p>Tailsurf has no obligation to monitor, review, screen, or verify the accuracy, legality, quality, or appropriateness of any user-generated content, including but not limited to profile information, service descriptions, pricing, testimonials, photos, qualifications, certifications, or insurance claims. The presence of content on the Service does not imply that Tailsurf has reviewed or approved such content.</p>
            <p>Tailsurf reserves the right, but has no obligation, to remove or disable access to any content that violates these Terms or that we determine, in our sole discretion, to be harmful, offensive, or objectionable.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">32. Governing Law</h2>
            <p>These Terms are governed by and construed in accordance with the laws of the State of New Jersey, United States, without regard to its conflict of law principles. For any claims not subject to arbitration, you consent to the exclusive jurisdiction and venue of the state and federal courts located in Essex County, New Jersey.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">33. Severability</h2>
            <p>If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">34. Entire Agreement</h2>
            <p>These Terms, together with the Privacy Policy and any other legal notices or policies published by Tailsurf on the Service, constitute the entire agreement between you and Tailsurf regarding your use of the Service. These Terms supersede all prior agreements, representations, and understandings.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">35. New Jersey Consumer Rights</h2>
            <p>Nothing in these Terms is intended to limit any rights you may have under the New Jersey Truth-in-Consumer Contract, Warranty and Notice Act (N.J.S.A. 56:12-14 et seq.) or the New Jersey Consumer Fraud Act (N.J.S.A. 56:8-1 et seq.). To the extent any provision of these Terms would violate any clearly established legal right of a consumer under New Jersey law, that provision shall not apply to consumers located in New Jersey. This includes, but is not limited to, any limitation on consequential damages, liability caps, or warranty disclaimers that would otherwise violate New Jersey consumer protection statutes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">36. Contact</h2>
            <p>If you have questions about these Terms, please contact us at:</p>
            <p className="mt-2">
              <strong>TAILSURF LLC</strong><br />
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

export default Terms;
