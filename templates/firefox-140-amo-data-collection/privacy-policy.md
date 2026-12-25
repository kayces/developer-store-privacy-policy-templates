# Privacy Policy for [Your Firefox Add-on Name]

*Last updated: 2026-12-25*

## Overview & Single Purpose

This Privacy Policy explains how [Your Firefox Add-on Name] ([https://your-addon.example.com]), a Mozilla Firefox WebExtension add-on, collects, accesses, uses, stores, and shares user data. We designed [Your Firefox Add-on Name] around a clear single purpose: Deliver a focused, local-first browser utility compliant with Mozilla Add-on Policies..

We request only the minimum browser permissions required to deliver this single purpose and never collect browsing history or personal data unrelated to the extension's core functionality.

## Browser Permissions & Data Accessed

The extension declares only the permissions necessary for its functionality. Each permission is used strictly as follows:

- storage: Used exclusively to save your extension preferences, local workspace state, and configuration in browser storage (chrome.storage.local or chrome.storage.sync).
- activeTab: Grants temporary, user-initiated access to the currently active tab only when you explicitly click the extension icon or trigger a keyboard shortcut. We do not monitor tabs in the background.

## How Data Is Processed & Transmitted

Local-First Processing: By default, all page content, settings, and user inputs processed by [Your Firefox Add-on Name] remain locally on your device inside your browser and are not transmitted to external developer servers.

## Mozilla Firefox Add-ons (AMO) & data_collection_permissions Declaration

In compliance with Mozilla Firefox Add-on Policies ("No Surprises" principle) and Firefox 140+ / Firefox for Android 142+ manifest requirements, [Your Firefox Add-on Name] (Add-on ID: [addon@example.com]) explicitly declares its external data transmission posture via browser_specific_settings.gecko.data_collection_permissions in manifest.json:

- Required Data Collection ("required": ["none"]): This add-on requires ZERO external personal or browsing data collection to perform its core functionality. All primary operations execute locally inside the browser sandbox.
- Optional Telemetry: None. We do not bundle third-party analytics SDKs, remote executable scripts, or unannounced telemetry pings.
- Source Auditability & No Surprises: Outbound network requests occur strictly as documented above and never sell, broker, or repurpose Firefox user data for advertising.

## Data Retention & Uninstallation

Retention Schedule: stored locally inside browser.storage.local until uninstalled.

Server-side records (if any, such as billing receipts or support emails) are retained only as long as necessary to provide the service or satisfy legal accounting obligations. You may request deletion at any time by emailing [privacy@example.com].

## Data Security

All network requests made by [Your Firefox Add-on Name] use HTTPS/TLS encryption in transit. We follow least-privilege engineering practices, never bundle remote executable code (compliant with Manifest V3), and restrict access to any backend credentials.

## EEA, UK & Swiss Rights (GDPR / UK GDPR)

If you reside in the EEA, the UK, or Switzerland, we process personal data only under lawful bases (performance of contract, legitimate interests in security, or explicit consent). You have the right to access, rectify, erase, restrict, object to, or port your personal data, and to lodge a complaint with your local data protection authority. Contact [privacy@example.com] to exercise any right; we respond within 30 days.

## California Privacy Rights (CCPA / CPRA)

California residents have the right to know what personal information is collected, request deletion or correction, and be free from discrimination. We do not sell or share personal information for cross-context behavioral advertising. Submit requests to [privacy@example.com].

## Changes & Contact

We may update this policy when we add permissions or features; material changes will be reflected in the "Last updated" date and extension release notes.

Developer contact: [privacy@example.com].

---

*Generated with [Firefox AMO data_collection_permissions Privacy Policy Generator](https://privacy-policy-generator.web-tools-box.com/firefox-addon-amo-data-collection-privacy-policy-generator/) by Policy Generator for Developers.*
