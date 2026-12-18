import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and Kenya Data Protection Act Compliance",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-neutral-400 hover:text-neutral-200 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
          <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
        </div>
        <p className="text-sm text-neutral-400 mb-8">Effective Date: October 31, 2026 | Kenya Data Protection Act, 2019 Compliant</p>

        <div className="space-y-6 text-sm text-neutral-300 leading-relaxed">
          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">1. Principles of Data Protection (Section 25)</h2>
            <p>We process personal data lawfully, fairly, and transparently, adhering strictly to data minimization and purpose limitation. We do not sell or monetize personal information.</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">2. Your Rights as a Data Subject (Section 26)</h2>
            <p>Under Section 26 of the Kenya Data Protection Act, you have the right to access your data, request corrections, object to automated processing, and request permanent erasure.</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-neutral-400">
              <li><strong>Data Export:</strong> You can export your data profile via <code>/api/user/export</code>.</li>
              <li><strong>Right to Erasure:</strong> You can request complete account deletion via <code>/api/user/delete</code>.</li>
            </ul>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">3. Subprocessors &amp; Cross-Border Transfers (Section 48)</h2>
            <p>Operational data is stored and processed with enterprise security safeguards (AES-256 encryption at rest, TLS 1.3 in transit) using trusted subprocessors bound by Data Processing Agreements.</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">4. 72-Hour Breach Notification</h2>
            <p>In accordance with Section 43 of the DPA, any confirmed security breach impacting personal data will be communicated to the Office of the Data Protection Commissioner (ODPC) and affected users within 72 hours.</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">5. Data Protection Officer Contact</h2>
            <p>For data protection requests or ODPC compliance inquiries, contact: <span className="text-emerald-400">Tatibaraka@gmail.com</span>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
