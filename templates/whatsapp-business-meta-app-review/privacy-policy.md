# WhatsApp Business & Meta Platform Privacy Policy for [Your WhatsApp / Meta Business App]

*Last updated: 2026-12-22*

## Overview & Meta Platform Integration Scope

This Privacy Policy describes how [Your WhatsApp / Meta Business App] ([https://your-meta-app.example.com]) collects, processes, stores, and deletes information received through Meta Platforms, Inc. APIs — including the WhatsApp Business Platform (Cloud API), Instagram Messaging / Graph API, Messenger Platform, and/or Facebook Login — in strict compliance with the Meta Platform Terms and Developer Policies.

Authorized Meta Permissions / Scopes: [Your WhatsApp / Meta Business App] requests and processes only the minimum approved scopes required to deliver our user- and business-facing messaging or automation services (whatsapp_business_messaging, whatsapp_business_management, instagram_manage_messages).

## Data Received via Meta & WhatsApp APIs

We collect and process only the following categories of platform data:

- WhatsApp Business Cloud API Data: WhatsApp Business Account (WABA) ID, business phone number ID, end-user phone numbers (wa_id), profile display names, inbound/outbound message payloads, media attachments you send to the business number, and message delivery/read status webhooks.
- Instagram & Messenger Webhook Data: Instagram-Scoped User IDs (IGSID) / Page-Scoped User IDs (PSID), direct message text/attachments sent to connected business accounts, comment-to-DM trigger payloads, and encrypted Page/Business OAuth access tokens.
- Facebook Login Profile Data: App-Scoped User ID, name, and email address explicitly authorized by you on the Meta OAuth consent screen solely to create and authenticate your account.
- Automated AI / Webhook Reply Processing: Where businesses enable AI-assisted customer support, inbound message text is routed securely over TLS to configured LLM inference APIs strictly to draft or send customer replies within Meta's 24-hour customer service window, with zero model training on end-user conversations.
- Business Customer & Billing Records: Merchant/workspace admin email, company name, webhook configuration, and subscription status processed via our billing provider.

## Permitted Use & Strict Meta Platform Restrictions

In accordance with Meta Platform Terms, WhatsApp Business Messaging Policy, and GDPR/CCPA principles, we use Meta Platform Data exclusively to:

- Deliver customer-initiated conversations, support replies (within the 24-hour service window), and explicitly opted-in WhatsApp utility/authentication/marketing templates
- Authenticate connected business accounts, route webhooks reliably, and prevent spam, fraud, or policy abuse
Strict Prohibitions: We NEVER sell, license, or transfer Meta Platform Data or WhatsApp phone numbers to data brokers or ad networks; NEVER combine end-user messaging records across unrelated business tenants for cross-merchant profiling; and NEVER send unsolicited WhatsApp messages without verifiable user opt-in.

## User Data Deletion Instructions & Callback (Meta App Review Compliance)

Pursuant to Meta Platform Terms (User Data Deletion requirement for Meta App Review), any end user or business administrator may request complete permanent deletion of all personal data and messaging logs associated with their phone number, Facebook/Instagram App-Scoped User ID, or WhatsApp Business Account at any time:

1. Remove App Authorization in Meta Settings (if connected via Facebook / Instagram Login): Go to your Facebook or Instagram Account -> Settings & Privacy -> Settings -> Apps and Websites, locate [Your WhatsApp / Meta Business App], and click "Remove" (and tick the option to delete associated activity/data).

2. Direct Self-Service / Email Erasure Request (WhatsApp & All Users): Submit a deletion request via [https://your-meta-app.example.com/data-deletion] or emailing [privacy@example.com], including the WhatsApp phone number (in international format) or Meta User/Business ID you wish purged.

3. Verification & 30-Day Completion SLA: Upon receiving a valid request, we verify ownership (for example via a one-time confirmation code to the requesting phone number or email), purge all associated conversation logs, identifiers, and OAuth tokens from active databases within 7 to 30 calendar days, and issue a written deletion confirmation receipt.

4. Automated Meta Data Deletion Callback Endpoint: Where Facebook Login is enabled, our server implements Meta's signed_request Data Deletion Request Callback endpoint, automatically queuing account data erasure and returning a JSON confirmation_code and status tracking URL as required by Meta App Review.

## Data Retention & Security

Retention Schedule: retained for active workspace messaging history; purged within 7-30 days of verified deletion request.

All Meta webhook endpoints verify X-Hub-Signature-256 HMAC-SHA256 signatures, enforce TLS 1.2+ in transit, and encrypt stored WABA / OAuth access tokens at rest (AES-256).

## GDPR & UK GDPR Data Protection Roles

For end-user customer messages processed on behalf of a business using our platform, the business acts as Data Controller and [Your WhatsApp / Meta Business App] acts as Data Processor under a Data Processing Agreement (DPA). EEA, UK, and Swiss individuals may exercise access, rectification, restriction, portability, or erasure rights by contacting the business directly or emailing [privacy@example.com].

## California Privacy Rights (CCPA / CPRA)

We act as a Service Provider for business messaging data and do not sell or share personal information. California residents may submit access or deletion requests to [privacy@example.com].

## Updates & Contact

This policy is publicly accessible over HTTPS without login walls for users and automated platform compliance reviewers. Privacy & Data Deletion Officer: [privacy@example.com].

---

*Generated with [WhatsApp Business & Meta App Review Privacy Policy Generator](https://privacy-policy-generator.web-tools-box.com/whatsapp-business-meta-app-review-privacy-policy-generator/) by Policy Generator for Developers.*
