# Mobile App Privacy Policy for [Your iOS AI App Name]

*Last updated: 2026-12-25*

## Introduction

This Mobile App Privacy Policy describes how [Your iOS AI App Name] ([https://your-ios-app.example.com], App ID: com.example.youraiapp) collects, uses, stores, and protects personal information on iOS and/or Android devices.

This policy is structured to align directly with Apple App Store Connect Privacy Nutrition Labels and Google Play Data Safety disclosures.

## App Privacy Categories (Nutrition Labels & Data Safety)

Our data collection maps to store privacy categories as follows:

- Data Linked to You: Account identifiers (name, email, user ID), user-generated content you save in the app, and subscription/entitlement records used to provide your personalized account.
- In-App Purchases & Subscriptions: All payments are processed directly by Apple App Store (StoreKit) or Google Play Billing. We receive purchase receipts and subscription status only; we never collect or store credit card details.

## Zero Cross-App Tracking Declaration

[Your iOS AI App Name] does NOT track you across apps or websites owned by other companies, does NOT collect the iOS Advertising Identifier (IDFA) or Android Advertising ID for ad targeting, and does NOT share personal data with data brokers. This matches our App Store "Data Used to Track You: None" declaration.

## Third-Party AI Data Sharing & Explicit In-App Consent (Apple Guideline 5.1.2(i))

In strict compliance with Apple App Store Review Guideline 5.1.2(i), [Your iOS AI App Name] clearly discloses where user-submitted content (such as text prompts, voice transcriptions, documents, or selected images) is transmitted to external third-party AI inference providers (OpenAI API, Anthropic Claude API) to perform user-initiated AI features.

- Explicit Runtime Permission Before Sending: Before transmitting any personal data or user content to a third-party AI provider for the first time, the app presents a clear in-app disclosure naming the AI provider(s) and data categories and obtains your explicit opt-in consent. This consent is separate from Apple App Tracking Transparency (ATT).
- Zero Foundation Model Training & Equivalent Protection: Commercial third-party AI API endpoints are contractually restricted from using your inputs or outputs to train generalized foundation models and provide data protection equal to or stronger than this Privacy Policy. You may withdraw AI consent or disable AI features at any time inside in-app Settings.

## Apple Privacy Manifest (PrivacyInfo.xcprivacy · ITMS-91053) & Anti-Fingerprinting

[Your iOS AI App Name] ships an Apple PrivacyInfo.xcprivacy manifest declaring all Required Reason APIs and bundled third-party SDKs. We NEVER combine system API signals to fingerprint devices across apps or sessions:

- UserDefaults (NSPrivacyAccessedAPICategoryUserDefaults · Reason CA92.1): Accessed exclusively to read and persist app-specific user preferences and state inside our app container.
- File Timestamps (NSPrivacyAccessedAPICategoryFileTimestamp · Reason C617.1): Accessed exclusively to display or manage timestamps of files inside our own app or app-group container.

## Account & Data Deletion (Google Play Web URL & App Store Guideline 5.1.1(v))

If [Your iOS AI App Name] supports account creation, you can permanently delete your account and associated personal data at any time via Settings -> Account -> Delete Account or emailing [privacy@example.com]. Upon confirmation, your account profile and personal records are permanently erased (excluding records we are legally required to retain for tax or fraud-prevention purposes, such as anonymized transaction receipts).

## Data Retention & Security

We retain personal data only while your account is active or as needed to deliver the app, deleting or anonymizing data promptly upon account deletion.

All data transmitted between the mobile app and servers is encrypted in transit using TLS 1.2+.

## EEA, UK & Swiss Rights (GDPR)

You have the right to access, correct, export, or erase your personal data, withdraw consent, and complain to a supervisory authority. Email [privacy@example.com] and we will respond within 30 days.

## California Privacy Rights (CCPA / CPRA)

California residents may request knowledge, correction, or deletion of personal information via [privacy@example.com]. We do not sell personal information.

## Changes & Contact

Material updates are noted by the "Last updated" date above. Support & privacy contact: [privacy@example.com].

---

*Generated with [Apple PrivacyInfo.xcprivacy & Guideline 5.1.2(i) AI Policy Generator](https://privacy-policy-generator.web-tools-box.com/apple-privacyinfo-xcprivacy-ai-sdk-disclosure-generator/) by Policy Generator for Developers.*
