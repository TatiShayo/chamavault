import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service and User Agreement",
};

export default function TermsPage() {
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
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-neutral-400 mb-8">Effective Date: October 31, 2026 | Governing Law: Republic of Kenya</p>
        
        <div className="space-y-6 text-sm text-neutral-300 leading-relaxed">
          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">1. Acceptance of Terms</h2>
            <p>By accessing, signing up for, or using this application, you agree to be bound by these Terms of Service. If you do not agree, you must discontinue use immediately.</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">2. Kenya Legal Compliance</h2>
            <p>Use of this service must comply with the Kenya Computer Misuse and Cybercrimes Act (2018), the Kenya Data Protection Act (2019), and the Consumer Protection Act (2012). Users are prohibited from reverse engineering, unauthorized scanning, or distributing malicious payloads.</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">3. Limitation of Liability</h2>
            <p>To the maximum extent permitted by applicable law, this software is provided &quot;AS-IS&quot; without warranties of any kind. The developer&apos;s total aggregate liability is strictly capped at KES 10,000 (or amounts paid in the preceding 3 months).</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">4. Dispute Resolution &amp; Arbitration</h2>
            <p>Any dispute arising from these terms shall be settled by confidential arbitration in Nairobi, Kenya, in accordance with the Arbitration Act (1995 as amended).</p>
          </section>

          <section className="border-t border-neutral-800 pt-4">
            <h2 className="text-lg font-semibold text-white mb-2">5. Privacy &amp; Data Rights</h2>
            <p>Your personal data is handled according to our <Link href="/privacy" className="text-emerald-400 underline hover:text-emerald-300">Privacy Policy</Link>, complying with Kenya Data Protection Act Sections 25 and 26.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
