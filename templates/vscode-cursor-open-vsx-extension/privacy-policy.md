# IDE & Editor Extension Privacy Policy for [Your VS Code / Cursor Extension Name]

*Last updated: 2026-12-25*

## Scope & Marketplace Overview

This Privacy Policy explains how [Your VS Code / Cursor Extension Name] ([https://your-ide-extension.example.com], Extension ID: [publisher.extension-id]) accesses, processes, transmits, and stores developer workspace data inside Visual Studio Code, Cursor, Windsurf, VSCodium, or compatible Open VSX editors.

We adhere to Visual Studio Code Marketplace Publisher Terms and Open VSX Registry transparency standards: your source code belongs to you, and our extension accesses editor state strictly to execute developer-requested features.

## Workspace Data & Source Code Handling

Depending on the features you invoke, [Your VS Code / Cursor Extension Name] handles data as follows:

- Local Workspace & Configuration State: Extension settings stored locally via VS Code workspaceConfiguration / globalState, and credentials stored encrypted inside the OS keychain via the VS Code SecretStorage API (context.secrets).
- Active Editor Buffer & Selected Code Snippets: When you explicitly invoke an inline completion, refactor command, chat query, or lint action, the selected code range, active file language ID, and relevant surrounding AST/context are read to fulfill that command. Files matching .gitignore, .cursorignore, or sensitive-file exclusion patterns (.env, *.pem, credentials) are excluded where configured.
- External AI / LLM API Inference: User-triggered code prompts are transmitted over TLS 1.2+ to our configured inference provider(s) (OpenAI API, Anthropic Claude API, or user-configured local Ollama / BYOK endpoint). Commercial API requests are configured NOT to train generalized foundation models on your proprietary source code.
- Bring-Your-Own-Key (BYOK) Direct Mode: When you supply your own API key or local model URL, requests travel directly from your IDE machine to your chosen model endpoint without proxying your source code through our developer backend.
- Local Language Server (LSP) Analysis: Syntax trees, diagnostics, and symbol indexing execute locally on your workstation inside the Language Server process without uploading repositories to external servers.

## Telemetry & Adherence to VS Code Global Opt-Out (isTelemetryEnabled)

[Your VS Code / Cursor Extension Name] respects your global IDE telemetry preferences programmatically via vscode.env.isTelemetryEnabled and vscode.env.onDidChangeTelemetryEnabled (as well as Microsoft's @vscode/extension-telemetry conventions where used).

- Global Opt-Out Honored Immediately: If you set "telemetry.telemetryLevel" to "off" (or disable telemetry via enterprise group policy / Cursor privacy mode), our extension immediately ceases all diagnostic and usage telemetry transmissions with zero error prompts or nagging.
- Strict PII & Path Scrubbing: Where telemetry is enabled, events are limited to anonymized command invocation counts, extension version, OS platform, and sanitized stack traces (with local file paths, usernames, repository names, and source code stripped prior to transmission).

## Data Retention, Uninstallation & Security

Retention Schedule: ephemeral API inference only; local workspace settings stored on developer workstation.

All external API calls enforce HTTPS/TLS encryption, never log raw API keys or bearer tokens, and never sell developer data or source code to third parties. Questions or erasure requests: [privacy@example.com].

## EEA, UK & Swiss Rights (GDPR)

Developers in the EEA, UK, and Switzerland may request access, rectification, portability, or erasure of any account/support personal data we hold by emailing [privacy@example.com]. International sub-processor transfers rely on Standard Contractual Clauses (SCCs) or the EU-US Data Privacy Framework.

## California Privacy Rights (CCPA / CPRA)

California residents have the right to request disclosure or deletion of personal information via [privacy@example.com]. We do not sell or share personal information.

## Changes & Contact

Material updates are published in our Marketplace CHANGELOG and reflected in the "Last updated" date above. Publisher contact: [privacy@example.com].

---

*Generated with [VS Code & Cursor Extension Privacy Policy Generator](https://privacy-policy-generator.web-tools-box.com/vscode-cursor-extension-privacy-policy-generator/) by Policy Generator for Developers.*
