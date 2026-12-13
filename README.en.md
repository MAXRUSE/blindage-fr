<div align="center">

# 🛡️ Blindage

**Harden your website in a single command.**
Your AI audits the whole project, fixes what it safely can, and hands you a clear report.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757)](#claude-code)
[![Cursor · Copilot · Codex](https://img.shields.io/badge/Cursor%20%C2%B7%20Copilot%20%C2%B7%20Codex-compatible-555)](#any-ai-agent)
[![95 checks](https://img.shields.io/badge/checks-95-2ea44f)](skills/blindage/CHECKLIST.md)

[Français](README.md) · **English**

</div>

---

*Blindage* is French for "armor plating". You built your site with an AI. It works. But your Stripe key may be in the browser bundle, anyone may unlock the paid plan by visiting `/thanks?success=true`, your analytics may load before the cookie banner, and your passwords may be hashed with plain SHA-256.

Blindage gives your AI agent (Claude Code, Cursor, Copilot, Codex…) a complete playbook: **95 checks** across 8 modules, concrete fixes, battle-tested example code, and a report template.

> The playbook files are written in **French**. Modern AI agents follow them without trouble, and the skill tells them to write the report **in your language**. English translations of the modules are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## ⚡ Quick start

### Claude Code

```
/plugin marketplace add max656128-star/blindage
/plugin install blindage@blindage
```

Then say **"Harden my site with Blindage"** (or type `/blindage:blindage`).

<details>
<summary>Manual install (no plugin)</summary>

```bash
git clone --depth 1 https://github.com/max656128-star/blindage.git
cp -r blindage/skills/blindage ~/.claude/skills/
```

Then run `/blindage` in Claude Code.
</details>

### Any AI agent

Open your project, switch your AI to **agent mode**, and paste this one prompt:

```text
Run `npx --yes degit max656128-star/blindage/skills/blindage .blindage` at the project root,
then read `.blindage/SKILL.md` and apply it fully to this project.
Write the final report in English.
```

Persistent integrations (Cursor rule, Copilot `/blindage` prompt file, `AGENTS.md` block): [`skills/blindage/integrations/`](skills/blindage/integrations/).

## 🔍 What it checks

| Module | Checks | Highlights |
|---|---|---|
| 1. App security | 25 | secrets in code **and git history** (then revoke and rotate), real auth, password hashing, **login attempt limits**, **account and session expiry**, XSS, CSRF, SQL injection, admin routes, rate limiting, CORS, headers, session cookies, reset links, uploads, debug mode, vulnerable deps, exposed files, suspicious-activity logging |
| 2. Stripe payments | 6 | server-side payment verification, signed and de-duplicated webhooks, idempotency keys, subscription sync, Radar, card-testing defenses |
| 3. Cloudflare | 10 | `_headers`, Worker headers, HTTPS redirect, Workers rate limiting, `wrangler secret`, `.assetsignore`, `run_worker_first`, TLS, WAF / Bot Fight Mode, observability |
| 4. GDPR / France & EU | 10 | real cookie consent, retention, right to erasure, privacy policy, terms, refunds, legal notice, accessibility |
| 5. UX quality | 20 | dark mode, search, mobile menu, skip link, show password, collapsible FAQ, error messages, confirmations… |
| 6. Start a site | guide | a clean project from day one |
| 7. Design | 10 | a real visual identity, no more “AI-generated look”, spacing, color, type |
| 8. Animations | 8 | smooth, purposeful motion, no layout shift, mobile polish |
| 9. Copy | 6 | natural website copy without AI writing tics |

## 💡 Our recommendations

### 💳 Payments: we recommend Stripe

No monthly fee (a fee per sale), a payment page hosted by Stripe so card numbers never touch your site, cards, Apple Pay and Google Pay, built-in fraud protection (Radar), and ready-made subscriptions and customer portal.

What Blindage sets up:
- ✅ Nobody gets paid access without actually paying (every payment is checked with Stripe by the server)
- ✅ No double charges (a double click or a repeated message only counts once)
- ✅ Stripe messages are signature-checked: no fake "payment succeeded"
- ✅ Subscriptions always in sync (cancellation, failed payment, refund, dispute)
- ✅ Radar anti-fraud enabled
- ✅ Card-testing protection (logged-in users only, limited attempts, server-side prices)

### ☁️ Hosting: we recommend Cloudflare

Free plan that is enough for most sites (unlimited static pages and files, 100,000 Worker requests per day), automatic HTTPS, a global network, built-in DDoS protection, and one-command deploys (`npx wrangler deploy`).

The 10 settings Blindage applies: security headers on pages (`_headers`) and on Worker responses, HTTP → HTTPS redirect, rate limiting on login and payment, secrets via `wrangler secret`, private files never published (`.assetsignore`), `/api/` always handled by the Worker (`run_worker_first`), Always Use HTTPS and minimum TLS, WAF and Bot Fight Mode, logs enabled.

## ⚙️ Ground rules for the AI

- 🔒 Never print a secret; never type a password for you.
- ✋ Ask before anything irreversible: rewriting git history, deleting, deploying, major upgrades.
- 🧾 Never invent legal details: missing info becomes `[À COMPLÉTER]` (to be completed).
- 🧪 Don't break the site: small changes, build and tests re-run after each module.

## ⚠️ What it is not

Not legal advice, not a penetration test. It is a guided code-and-config audit run by your own AI: it removes the most common mistakes and tells you exactly which steps only you can do.

## 🏷️ Badge

```markdown
[![Hardened with Blindage](https://img.shields.io/badge/hardened%20with-Blindage-2ea44f)](https://github.com/max656128-star/blindage)
```

## License

[MIT](LICENSE)
