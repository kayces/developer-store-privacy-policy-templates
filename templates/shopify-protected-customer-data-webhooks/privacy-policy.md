# Shopify App Privacy Policy for [Your Shopify App Name]

*Last updated: 2026-12-25*

## Overview & Role as Data Processor

[Your Shopify App Name] ("the App", [https://your-shopify-app.example.com]) is a Shopify application that integrates with merchants' Shopify stores. This Privacy Policy explains how we collect, process, store, and delete merchant and end-customer data in compliance with the Shopify API Terms of Use, Shopify App Store requirements, GDPR, and CCPA.

For merchant account and billing information, we act as a Data Controller. For store customer, order, and fulfillment data accessed through Shopify APIs on a merchant's behalf, we act as a Data Processor acting solely on the merchant's documented instructions.

## Information Accessed from Shopify Stores

When a merchant installs [Your Shopify App Name], we access only the data required to operate the App:

- Merchant & Store Data: Shop domain (*.myshopify.com), store owner/staff email, store timezone/currency, app settings, and encrypted Shopify OAuth access tokens.
- Authorized Shopify API Scopes: The App accesses read_orders, read_customers, write_fulfillments.
- Shopify Protected Customer Data — Level 1 (Non-PII Customer & Order Data): We process minimized non-PII customer and order attributes (such as customer ID, order totals, line items, tags, and fulfillment timestamps) strictly as approved in the Shopify Partner Dashboard under Shopify's data minimization rules.
- Shopify Protected Customer Data — Level 2 (PII Fields: Name, Email, Phone, Physical Address): Accessed ONLY where explicitly justified and approved by Shopify's Data Protection Review to perform core merchant features (such as shipping labels, transactional notifications, or invoices). Level 2 PII is encrypted in transit and at rest (including encrypted backups), strictly separated between production and test environments, and protected with role-based access controls and audit logging.
- Billing Data: App subscriptions and usage charges are processed directly via the Shopify Billing API. We do not collect or store merchant payment card numbers.

## Shopify Mandatory Compliance Webhooks (GDPR / CPRA Automation)

[Your Shopify App Name] implements and maintains verified HMAC-SHA256 signed endpoints (https://app.example.com/webhooks) configured in shopify.app.toml for all three Shopify Mandatory Compliance Webhooks:

- customers/data_request: When a store customer requests a copy of their personal data via the merchant, we compile and deliver any stored customer records associated with that shop within 30 days.
- customers/redact: When Shopify triggers a customer erasure request, we permanently delete or irreversibly anonymize all personal data belonging to that customer from our active databases within 30 days (unless legally required to retain specific billing/tax records).
- shop/redact: Triggered 48 hours after a merchant uninstalls [Your Shopify App Name] (or closes the store); we permanently purge all store tokens, merchant configuration, and cached customer/order records associated with that shop.
- Cryptographic Webhook Verification (X-Shopify-Hmac-Sha256): Every incoming compliance webhook payload is verified against our Shopify Client Secret using raw-body HMAC-SHA256 and constant-time digest comparison; requests with missing or invalid signatures are rejected immediately with HTTP 401 Unauthorized.

## Data Retention & Sub-processors

Retention Schedule: purged within 48 hours of shop/redact uninstall webhook or 30 days of customers/redact.

Sub-processors & Security: We host the App on reputable cloud infrastructure with TLS 1.2+ encryption in transit, AES-256 encryption at rest, role-based access control, and signed Data Processing Agreements (DPAs) with all sub-processors. We never sell merchant or customer data.

## GDPR & UK GDPR Compliance

Merchants and end-customers in the EEA, UK, and Switzerland may exercise access, rectification, portability, restriction, or erasure rights directly through Shopify's admin privacy tools (which invoke our automated webhooks) or by emailing [privacy@example.com]. International transfers use Standard Contractual Clauses (SCCs) or the EU-US Data Privacy Framework.

## California Privacy Rights (CCPA / CPRA)

We operate as a "Service Provider" under the CCPA/CPRA with respect to merchant customer data. We do not sell, share, or combine customer personal information across unrelated merchants. Requests: [privacy@example.com].

## Changes & Contact

We notify merchants of material changes via the "Last updated" date and app changelog. Privacy & DPA inquiries: [privacy@example.com].

---

*Generated with [Shopify Protected Customer Data & Webhooks Policy Generator](https://privacy-policy-generator.web-tools-box.com/shopify-app-protected-customer-data-privacy-policy/) by Policy Generator for Developers.*
