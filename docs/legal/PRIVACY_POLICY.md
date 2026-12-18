# Privacy Policy

**Last Updated:** 2026-10-31  
**Effective Date:** 2026-10-31  
**Regulatory Framework:** Kenya Data Protection Act, 2019 (Act No. 24 of 2019) | EU GDPR | California Consumer Privacy Act (CCPA/CPRA)  
**Data Protection Contact:** `Tatibaraka@gmail.com`

This Privacy Policy explains how **ChamaVault** ("we", "us", or "our") collects, uses, processes, stores, and protects personal data when you use our software and services.

We operate under the fundamental principle of **data minimization** (collecting only data required for core operational function) and **zero monetization of personal data** (we never sell or rent your personal information).

---

## 1. Compliance with the Kenya Data Protection Act, 2019

### A. Principles of Data Protection (Section 25)
In accordance with **Section 25 of the Kenya Data Protection Act, 2019**, ChamaVault guarantees that personal data is:
1. **Processed Lawfully, Fairly and Transparently:** Handled with clear user consent or contractual necessity.
2. **Collected for Explicit, Specified and Legitimate Purposes:** Never processed for incompatible secondary purposes.
3. **Adequate, Relevant and Limited (Data Minimization):** Restricted to the exact requirements of service delivery.
4. **Accurate and Kept Up to Date:** Every reasonable step is taken to ensure inaccurate personal data is erased or rectified.
5. **Kept in a Form Identifying Data Subjects No Longer Than Necessary:** Retained per strict statutory schedules.
6. **Integrity and Confidentiality:** Protected by technical defense-in-depth measures (AES-256 encryption at rest, TLS 1.3 in transit).

### B. Statutory Registration Notice (Section 18)
Pursuant to Section 18 of the Kenya Data Protection Act and the Data Protection (Registration of Data Controllers and Data Processors) Regulations, entities processing personal data in Kenya above the statutory turnover/staff thresholds must maintain active registration with the **Office of the Data Protection Commissioner (ODPC)** (Website: [www.odpc.go.ke](https://www.odpc.go.ke)).

---

## 2. Categories of Data Collected Specifically by ChamaVault

| Data Category | Specific Elements Collected | Operational Purpose | Retention Period |
| :--- | :--- | :--- | :--- |
| **Account Credentials** | Full Name, Email Address, Password Hash | Account authentication & security | Maintained until account closure |
| **M-Pesa Identifiers** | Kenyan Mobile Number (MSISDN), M-Pesa Transaction Codes | Payment reconciliation & contribution tracking | 7 years (statutory financial ledger) |
| **Chama Financial Records** | Double-entry contribution entries, loan schedules, payouts | Contractual ledger execution | Permanent audit log |
| **Media & Documents** | Chama constitution PDFs, meeting minutes, profile photos | Operational record-keeping | Retained per chama policy |
| **Diagnostic Telemetry** | Anonymized crash logs, latency, HTTP response codes | Security, debugging, and service reliability | Scrubbed of PII; rotated after 90 days |

---

## 3. Real Third-Party Subprocessors Bound by DPA

ChamaVault transmits operational payloads solely to the following authorized infrastructure subprocessors:

| Subprocessor | Operational Purpose | Processing Location | Security & Safeguards |
| :--- | :--- | :--- | :--- |
| **Safaricom Daraja (M-Pesa)** | STK push deposit initiation & C2B transaction confirmation | Kenya (Local) | Encrypted API |
| **Supabase Inc.** | PostgreSQL database & double-entry ledger hosting | Global / US East | AES-256 at rest |
| **Resend Inc.** | Transactional email and chama statement delivery | USA | TLS 1.3 in transit |
| **Anthropic PBC** | Chama meeting audio transcription & summary processing | USA | Ephemeral (zero retention) |

---

## 4. International Cross-Border Data Transfers (Section 48)
Where personal data is transferred across borders (such as between Kenya and cloud data regions in the EU or United States), such transfers strictly comply with **Section 48 of the Kenya Data Protection Act** through:
1. **Appropriate Technical Safeguards:** End-to-end TLS 1.3 encryption in transit and AES-256 encryption at rest.
2. **Equivalent Legal Protections:** Processing only by cloud providers operating under certified Data Processing Agreements (DPAs) with standard contractual clauses.

---

## 5. Your Legal Rights as a Data Subject (Section 26)
Under **Section 26 of the Kenya Data Protection Act (2019)**, you have the enforceable right to:
1. **Be Informed:** Understand how your personal data is collected and processed.
2. **Access Personal Data:** Request and receive a machine-readable copy of your personal data (`/api/user/export`).
3. **Object to Processing:** Object to automated processing or profiling.
4. **Correction / Rectification:** Request correction of inaccurate or incomplete personal records.
5. **Deletion / Right to Erasure:** Request permanent deletion of your account and associated personal data (`/api/user/delete`).
6. **Lodge Complaints:** File a statutory complaint with the **Office of the Data Protection Commissioner of Kenya** (Website: [www.odpc.go.ke](https://www.odpc.go.ke) | Email: info@odpc.go.ke).

To exercise any data subject right, navigate to your account settings or email our designated contact at `Tatibaraka@gmail.com`.

---

## 6. Security Architecture & 72-Hour Breach Notification
- **Encryption:** All communications require HTTPS/TLS 1.3. Persistent database tables utilize AES-256 volume encryption.
- **Breach Notification:** In the event of a confirmed breach of security leading to the accidental or unlawful destruction, loss, or unauthorized disclosure of personal data, we will notify affected data subjects and the Kenya ODPC within **seventy-two (72) hours** of confirmation, as required by Section 43 of the Act.
