# Plugin & Workspace Integration Privacy Policy for [Your Figma / Obsidian / Notion Plugin]

*Last updated: 2026-12-22*

## Scope & Plugin Sandbox Architecture

This Privacy Policy explains how [Your Figma / Obsidian / Notion Plugin] ([https://your-plugin.example.com]) accesses, processes, stores, and protects user files, design layers, notes, and account credentials when you install or run our plugin, widget, or workspace integration.

We follow a strict least-privilege, local-first design: your Figma canvases, Obsidian Markdown vaults, and Notion pages remain yours and are never harvested in the background.

## Data Accessed & Network Boundaries

Our plugin operates within the following strict technical boundaries:

- Figma Document & Canvas Selection Access: Inside Figma / FigJam, [Your Figma / Obsidian / Notion Plugin] reads only the currently selected frames, layers, styles, variables, or component nodes when you explicitly run the plugin UI action. Preferences are stored locally on your machine via figma.clientStorage.
- Figma Declared Network Access (networkAccess.allowedDomains): In strict compliance with Figma's plugin security sandbox, outbound HTTPS fetch/WebSocket requests are restricted exclusively to declared domains (api.openai.com, api.anthropic.com (or ["none"] for offline plugins)) solely to perform your requested export, asset sync, or API generation.
- Obsidian Local Markdown Vault Isolation: Inside Obsidian, your local Markdown (.md) notes, frontmatter, and vault attachments remain stored locally on your device filesystem. Our plugin never uploads your vault index to developer-owned servers.
- Zero Client-Side Telemetry (Obsidian Guideline Compliance): In strict adherence to Obsidian Community Plugin Developer Policies, [Your Figma / Obsidian / Notion Plugin] bundles ZERO client-side analytics, crash trackers (such as Sentry/Mixpanel/Google Analytics), or silent usage telemetry.
- Notion Official API & OAuth Capabilities: When connected to Notion, we access only the specific pages and databases you explicitly share with the integration under your approved Notion capabilities (Read/Update/Insert content). You can revoke access anytime in Notion Settings -> Connections.
- Optional External AI / BYOK API Calls: When you trigger an AI generation or note/design assistant action, only the selected layer text or note snippet is sent over HTTPS to the configured LLM API (OpenAI / Anthropic BYOK API). Commercial API endpoints are not permitted to train foundation models on your content.
- Paid Plugin Licensing & Payments: Paid licenses are processed via Figma Community Payments or external Merchant-of-Record providers (Stripe, Lemon Squeezy, Paddle, Gumroad). We store only license activation status and billing email, never payment card numbers.

## Data Retention, Revocation & Deletion

Retention Schedule: local vault and canvas settings stay in figma.clientStorage / local data.json until plugin removal.

If you hold a commercial license account or connected OAuth workspace, you may revoke OAuth tokens directly inside Figma/Notion settings and request complete erasure of server-side billing/account records by emailing [privacy@example.com].

## Security & Zero Data Brokerage

All declared external API calls enforce HTTPS/TLS 1.2+ encryption. We never sell, rent, broker, or monetize your design files, Markdown notes, or workspace documents with advertisers or third parties.

## EEA, UK & Swiss Rights (GDPR)

Users in the EEA, UK, and Switzerland hold full GDPR rights of access, rectification, portability, restriction, and erasure. Contact [privacy@example.com]; we respond within 30 days.

## California Privacy Rights (CCPA / CPRA)

California residents may request disclosure or deletion of any stored personal information via [privacy@example.com]. We do not sell or share personal information.

## Updates & Contact

Material changes to network domains or data handling are documented in plugin release notes and the "Last updated" date above. Developer contact: [privacy@example.com].

---

*Generated with [Figma & Obsidian Plugin Privacy Policy Generator](https://privacy-policy-generator.web-tools-box.com/figma-obsidian-plugin-privacy-policy-generator/) by Policy Generator for Developers.*
