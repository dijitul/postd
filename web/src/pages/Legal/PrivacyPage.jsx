import { Link } from 'react-router-dom'
import SiteHeader from '../../components/marketing/SiteHeader.jsx'
import { Seo } from '../../lib/head.jsx'
import SiteFooter from '../../components/marketing/SiteFooter.jsx'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cloud">
      <Seo
        title="Privacy Policy | postd.uk"
        description="How postd.uk collects, uses and protects your data, including connected social accounts, cookies and your rights under UK GDPR."
        path="/privacy"
      />
      <SiteHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="card-marketing p-6 sm:p-12">

          <div className="mb-10">
            <p className="eyebrow mb-2">Legal</p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-navy-900 mb-3">Privacy Policy</h1>
            <p className="text-sm text-slate-500">Last updated: 22 March 2026 &nbsp;&middot;&nbsp; Effective: 22 March 2026</p>
          </div>

          <div className="prose prose-slate max-w-none text-slate-500 leading-relaxed space-y-8">

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">1. Introduction</h2>
              <p>This Privacy Policy explains how dijitul (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), the company behind postd.uk, collects, uses, stores, and protects your personal data when you use our Service at <a href="https://postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">https://postd.uk</a>.</p>
              <p className="mt-3">We are committed to handling your personal data responsibly and in full compliance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. For the purposes of UK GDPR, dijitul is the data controller.</p>
              <div className="mt-4 bg-cloud rounded-xl p-4 text-sm space-y-1">
                <p><strong>Company:</strong> dijitul</p>
                <p><strong>Registered in:</strong> England and Wales</p>
                <p><strong>Address:</strong> Mansfield, Nottinghamshire, England</p>
                <p><strong>Email:</strong> <a href="mailto:hello@postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">hello@postd.uk</a></p>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">2. Data We Collect</h2>
              <p>We collect the following categories of personal and business data when you use the Service:</p>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="font-semibold text-navy-900">Account and Identity Data</p>
                  <p className="text-sm mt-1">Your full name, email address, business name, business description, and billing address.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Payment Data</p>
                  <p className="text-sm mt-1">Billing name and address. Payment card details are collected and processed directly by Stripe. We do not store full card numbers or CVV codes on our systems.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Social Media Access Tokens</p>
                  <p className="text-sm mt-1">When you connect a social media account (Facebook, X, LinkedIn, or Google Business Profile), we receive and store an access token issued by that platform. This token allows us to publish content to your account on your behalf.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Usage and Service Data</p>
                  <p className="text-sm mt-1">How you use the Service, including features accessed, content scheduled, and actions taken. Log data including IP address, browser type, pages visited, and timestamps.</p>
                </div>
                <div>
                  <p className="font-semibold text-navy-900">Communications Data</p>
                  <p className="text-sm mt-1">Messages you send us via email or through any support channels.</p>
                </div>
              </div>
              <p className="mt-4 text-sm">We do not knowingly collect data from children under 18. If you believe a child has provided us with personal data, please contact us at <a href="mailto:hello@postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">hello@postd.uk</a> and we will delete it promptly.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">3. How We Use Your Data</h2>
              <p>We use your personal data only for the purposes set out below and only where we have a lawful basis for doing so under UK GDPR.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-cloud">
                      <th className="text-left p-3 font-semibold text-navy-900 rounded-tl-lg">Purpose</th>
                      <th className="text-left p-3 font-semibold text-navy-900 rounded-tr-lg">Lawful Basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cloud">
                    {[
                      ['Creating and managing your account', 'Performance of a contract'],
                      ['Delivering the Service (scheduling and posting content)', 'Performance of a contract'],
                      ['Processing subscription payments', 'Performance of a contract'],
                      ['Generating AI-assisted content suggestions', 'Performance of a contract'],
                      ['Sending service notifications and updates', 'Performance of a contract / Legitimate interests'],
                      ['Improving and developing the Service', 'Legitimate interests'],
                      ['Complying with legal obligations', 'Legal obligation'],
                      ['Marketing communications (where opted in)', 'Consent'],
                    ].map(([purpose, basis]) => (
                      <tr key={purpose} className="hover:bg-white">
                        <td className="p-3 text-slate-600">{purpose}</td>
                        <td className="p-3 text-slate-500">{basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">4. Social Media Access Tokens</h2>
              <p>Access tokens are stored securely using industry-standard encryption, on servers located in the United Kingdom and/or the European Union. They are used solely for the purpose of publishing content to your social media accounts as directed by you through the Service.</p>
              <p className="mt-3">We do not share, sell, or transfer your access tokens to any third party, except where necessary to make authorised API calls to the relevant platform on your behalf. Tokens are deleted from our systems when you disconnect a social media account or delete your account.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">5. AI Content Generation (Anthropic and OpenAI)</h2>
              <p>The Service uses Anthropic&apos;s Claude API to write post text, and OpenAI&apos;s API to create optional post images. To write posts, we send Anthropic your business details, public text from your website and your public Google reviews. To create images, we send OpenAI a short description of the image.</p>
              <p className="mt-3 font-semibold text-navy-900">We do not send your name, email address, billing details, social media tokens, or any other personal data to Anthropic or OpenAI.</p>
              <p className="mt-3">Under their current commercial API terms, neither provider uses data sent through the API to train their models. Please refer to <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">Anthropic&apos;s Privacy Policy</a> and <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">OpenAI&apos;s Privacy Policy</a> for further information.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">6. Cookies</h2>
              <p>We use cookies and similar tracking technologies to enable the Service to function correctly and to improve your experience.</p>
              <div className="mt-4 space-y-4">
                <div className="bg-white rounded-xl p-4">
                  <p className="font-semibold text-navy-900 text-sm">Strictly Necessary Cookies</p>
                  <p className="text-sm text-slate-500 mt-1">Essential for the Service to operate, including session cookies that keep you logged in. These do not require your consent.</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="font-semibold text-navy-900 text-sm">Analytics Cookies (Google Analytics)</p>
                  <p className="text-sm text-slate-500 mt-1">We use Google Analytics to collect anonymised information about how visitors use the Service. IP anonymisation is enabled. You can opt out at any time by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">Google Analytics Opt-out Browser Add-on</a>.</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <p className="font-semibold text-navy-900 text-sm">Preference Cookies</p>
                  <p className="text-sm text-slate-500 mt-1">These remember your settings and choices to provide a more personalised experience.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">7. Third-Party Data Sharing</h2>
              <p>We do not sell, rent, or trade your personal data to any third party. We share your data only with the following service providers, and only to the extent necessary for them to provide their services to us:</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-cloud">
                      <th className="text-left p-3 font-semibold text-navy-900">Third Party</th>
                      <th className="text-left p-3 font-semibold text-navy-900">Purpose</th>
                      <th className="text-left p-3 font-semibold text-navy-900">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cloud">
                    {[
                      ['Stripe', 'Payment processing', 'USA (Data Privacy Framework)'],
                      ['Anthropic', 'AI post writing', 'USA (Standard Contractual Clauses)'],
                      ['OpenAI', 'AI image generation', 'USA (Standard Contractual Clauses)'],
                      ['Google Analytics', 'Service usage analytics', 'USA (Data Privacy Framework)'],
                      ['Meta, X, LinkedIn, Google', 'Publishing content on your behalf', 'Various'],
                      ['Hosting / Infrastructure', 'Data storage and service delivery', 'UK/EU'],
                    ].map(([party, purpose, location]) => (
                      <tr key={party} className="hover:bg-white">
                        <td className="p-3 font-medium text-navy-900">{party}</td>
                        <td className="p-3 text-slate-600">{purpose}</td>
                        <td className="p-3 text-slate-500">{location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">8. International Data Transfers</h2>
              <p>Some of our third-party service providers are based in the United States. Transfers of your personal data to these providers are conducted using appropriate UK GDPR safeguards, including the UK International Data Transfer Agreement (IDTA) and Standard Contractual Clauses.</p>
              <p className="mt-3">Your core account data, social media access tokens, and posted content data are stored on servers located within the United Kingdom and/or the European Union.</p>
            </section>

            <section id="deletion">
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">9. Data Retention</h2>
              <h3 className="font-semibold text-navy-900 mb-2">Deleting your data</h3>
              <p className="mb-4">You can disconnect Facebook, or any other platform, at any time from the Platforms page in postd, and we stop using its access token straight away. Removing postd from Business Integrations in your Facebook settings also stops us receiving any further data from your Facebook account. To close your postd account and delete everything we hold about you, including the Facebook Pages you connected and the posts we published to them, email <a href="mailto:hello@postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">hello@postd.uk</a> from the address you signed up with and we will confirm once it is done, within 30 days.</p>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-cloud">
                      <th className="text-left p-3 font-semibold text-navy-900">Data Category</th>
                      <th className="text-left p-3 font-semibold text-navy-900">Retention Period</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cloud">
                    {[
                      ['Account data (name, email, business info)', 'Duration of account, plus 2 years after closure'],
                      ['Social media access tokens', 'Deleted upon account deletion or disconnection'],
                      ['Billing and transaction records', '7 years (UK tax and accounting law)'],
                      ['Usage and log data', '12 months from collection'],
                      ['Support and communications', '2 years from last correspondence'],
                    ].map(([category, period]) => (
                      <tr key={category} className="hover:bg-white">
                        <td className="p-3 text-slate-600">{category}</td>
                        <td className="p-3 text-slate-500">{period}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">10. Your Rights Under UK GDPR</h2>
              <p>Under UK GDPR, you have the following rights in relation to your personal data:</p>
              <div className="mt-4 grid gap-3">
                {[
                  ['Right of Access', 'Request a copy of the personal data we hold about you. We will respond within 30 days.'],
                  ['Right to Rectification', 'Request that we correct any inaccurate or incomplete personal data.'],
                  ['Right to Erasure', 'Request that we delete your personal data, subject to any legal obligations to retain it.'],
                  ['Right to Restrict Processing', 'Request that we restrict processing of your data in certain circumstances.'],
                  ['Right to Data Portability', 'Receive your personal data in a structured, machine-readable format.'],
                  ['Right to Object', 'Object to processing based on legitimate interests, or to direct marketing at any time.'],
                  ['Right to Withdraw Consent', 'Where consent is the basis for processing, withdraw it at any time.'],
                ].map(([right, description]) => (
                  <div key={right} className="bg-white rounded-xl p-4">
                    <p className="font-semibold text-navy-900 text-sm">{right}</p>
                    <p className="text-sm text-slate-500 mt-1">{description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4">To exercise any of these rights, contact us at <a href="mailto:hello@postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">hello@postd.uk</a>.</p>
              <p className="mt-3">You also have the right to lodge a complaint with the UK Information Commissioner&apos;s Office (ICO): <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">ico.org.uk</a> &mdash; 0303 123 1113.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">11. Data Security</h2>
              <p>We implement appropriate technical and organisational measures to protect your data, including TLS encryption of data in transit, encryption of sensitive data at rest (including social media tokens), strict access controls, and secure data storage within UK/EU regions.</p>
              <p className="mt-3">In the event of a data breach likely to result in a risk to your rights and freedoms, we will notify you and the ICO as required by UK GDPR.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">12. Changes to This Privacy Policy</h2>
              <p>We may update this Privacy Policy from time to time. When we make material changes, we will notify you by email and/or via a prominent notice within the Service at least 14 days before the changes take effect. Your continued use of the Service after the effective date constitutes acceptance of the revised policy.</p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-3">13. Contact Us</h2>
              <div className="bg-cloud rounded-xl p-4 text-sm space-y-1">
                <p><strong>Email:</strong> <a href="mailto:hello@postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">hello@postd.uk</a></p>
                <p><strong>Website:</strong> <a href="https://postd.uk" className="text-cobalt-600 underline underline-offset-2 hover:text-cobalt-700">https://postd.uk</a></p>
                <p><strong>Post:</strong> dijitul, Mansfield, Nottinghamshire, England</p>
              </div>
              <p className="mt-3 text-sm">We aim to respond to all enquiries within 5 working days.</p>
            </section>

          </div>

          <div className="mt-10 pt-8 border-t border-line flex flex-wrap gap-4 text-sm text-slate-500">
            <Link to="/terms" className="underline hover:text-slate-600 transition-colors">Terms of Service</Link>
            <Link to="/" className="underline hover:text-slate-600 transition-colors">Back to postd.uk</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
