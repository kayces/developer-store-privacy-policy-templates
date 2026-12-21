# Shopify App Privacy Policy for [Your Shopify App Name]

*Last updated: 2026-12-22*

## Overview & Role as Data Processor

[Your Shopify App Name] ("the App", [https://your-shopify-app.example.com]) is a Shopify application that integrates with merchants' Shopify stores. This Privacy Policy explains how we collect, process, store, and delete merchant and end-customer data in compliance with the Shopify API Terms of Use, Shopify App Store requirements, GDPR, and CCPA.

For merchant account and billing information, we act as a Data Controller. For store customer, order, and fulfillment data accessed through Shopify APIs on a merchant's behalf, we act as a Data Processor acting solely on the merchant's documented instructions.

## Information Accessed from Shopify Stores

When a merchant installs [Your Shopify App Name], we access only the data required to operate the App:

- Merchant & Store Data: Shop domain (*.myshopify.com), store owner/staff email, store timezone/currency, app settings, and encrypted Shopify OAuth access tokens.
- Authorized Shopify API Scopes: The App accesses read_products, write_products, read_orders.
- Shopify Protected Customer Data (Level 1 & Level 2): Where required for core app functionality and explicitly approved by Shopify, we process minimized customer fields (such as customer ID, name, email, shipping address, or order line items) strictly to deliver the requested app feature. Protected Customer Data is encrypted at rest and never used for unauthorized marketing, profiling, or resale.
- Billing Data: App subscriptions and usage charges are processed directly via the Shopify Billing API. We do not collect or store merchant payment card numbers.

## Shopify Mandatory Compliance Webhooks (GDPR / CPRA Automation)

[Your Shopify App Name] implements and maintains verified HMAC-SHA256 signed endpoints configured in shopify.app.toml for all three Shopify Mandatory Compliance Webhooks:

- customers/data_request: When a store customer requests a copy of their personal data via the merchant, we compile and deliver any stored customer records associated with that shop within 30 days.
- customers/redact: When Shopify triggers a customer erasure request, we permanently delete or irreversibly anonymize all personal data belonging to that customer from our active databases within 30 days (unless legally required to retain specific billing/tax records).
- shop/redact: Triggered 48 hours after a merchant uninstalls [Your Shopify App Name] (or closes the store); we permanently purge all store tokens, merchant configuration, and cached customer/order records associated with that shop.

## Data Retention & Sub-processors

Retention Schedule: purged within 48 hours of receiving Shopify shop/redact webhook.

Sub-processors & Security: We host the App on reputable cloud infrastructure with TLS 1.2+ encryption in transit, AES-256 encryption at rest, role-based access control, and signed Data Processing Agreements (DPAs) with all sub-processors. We never sell merchant or customer data.

## GDPR & UK GDPR Compliance

Merchants and end-customers in the EEA, UK, and Switzerland may exercise access, rectification, portability, restriction, or erasure rights directly through Shopify's admin privacy tools (which invoke our automated webhooks) or by emailing [privacy@example.com]. International transfers use Standard Contractual Clauses (SCCs) or the EU-US Data Privacy Framework.

## California Privacy Rights (CCPA / CPRA)

We operate as a "Service Provider" under the CCPA/CPRA with respect to merchant customer data. We do not sell, share, or combine customer personal information across unrelated merchants. Requests: [privacy@example.com].

## Changes & Contact

We notify merchants of material changes via the "Last updated" date and app changelog. Privacy & DPA inquiries: [privacy@example.com].

---

*Generated with [Shopify App Privacy Policy Generator](https://privacy-policy-generator.web-tools-box.com/shopify-app-privacy-policy-generator/) by Policy Generator for Developers.*
