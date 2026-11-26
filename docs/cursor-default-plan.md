# Plan: Cursor / Cursor CLI as default agent path (Claude retained)

**Status:** ported to dedicated fork `witwiki/bullet-bot-starter`; maintain via §11  
**Scope:** this repository root (docs, site, skills, agent config). Canonical plan path: `docs/cursor-default-plan.md`.  
**GitHub:** https://github.com/witwiki/bullet-bot-starter  
**Non-goal:** Do **not** replace, delete, rename, or break any Claude Code / Claude connector flow. Claude remains a fully supported second option.  
**Default:** Cursor (IDE) and Cursor CLI first; Claude second.  
**Branding:** User-facing product name is **Solis**. Remove Bullet branding; replace visible text that says “Bullet” with “Solis” (see §2.1). Venue/protocol identifiers required for trading may remain where technically mandatory.

---

## 1. Product goal

Give Solis / local forks of `bullet-bot-starter` the **same agent-assisted flows Claude already has**, duplicated for Cursor, under **Solis** branding:

| Flow | Claude today (keep) | Cursor duplicate (add; make default) |
|---|---|---|
| Deploy / claim guidance | `DEPLOY-WITH-CLAUDE.md` + site `/deploy/` | `DEPLOY-WITH-CURSOR.md` + site CTA default |
| Build + install WASM plugin | `skills/bullet-wasm-plugin/SKILL.md` + site `/build/` | Cursor skill / rule + same build steps; Claude skill untouched |
| Operate / monitor bot | Claude MCP connector → `https://<host>/mcp` | Cursor MCP entry → same URL |
| Manual fallbacks | Render / Railway / Docker / bot page | Unchanged |

Users who prefer Claude keep every existing button, prompt, raw URL, and connector doc. New users see **Cursor first**.

---

## 2. Principles

1. **Duplicate, don’t replace.** Claude paths stay byte-stable where upstream/docs link them (`DEPLOY-WITH-CLAUDE.md`, `skills/bullet-wasm-plugin/SKILL.md` paths must not move — upstream AGENTS.md says so).
2. **Same safety model.** Paper first; wallet signs go-live / plugin approve / limit raises; never handle private keys in any agent.
3. **Prompts are fixed in HTML**, not taken from the URL query (existing `page.js` security note). Cursor pages must follow the same rule.
4. **Config is template-only.** MCP / Railway / Cursor configs checked in use placeholders; no real hosts, tokens, or wallets.
5. **This plan file is the living checklist** for config and UX decisions going forward (append under §11).
6. **Solis branding.** For this fork’s user-facing surfaces, remove Bullet logo/wordmark and replace copy that says “Bullet” with “Solis” (for now). Do not break Claude flows while doing so.

### 2.1 Branding / naming policy (Bullet → Solis)

**Intent (for now):** Present the product as **Solis**. Strip Bullet marketing branding. Where user-readable text says “Bullet”, prefer **Solis**.

| Layer | Action |
|---|---|
| Site UI (`site/**`) | No Bullet logo/wordmark (already commented); titles, leads, prompts, aria-labels, favicon mark → Solis wording / neutral mark |
| README, deploy/build playbooks, skills visible to users | “Bullet bot” / “Bullet trading bot” → **Solis bot** (or “Solis trading bot”); CTAs and badges use Solis |
| Cursor / Claude agent prompts fixed in HTML | Say Solis; still point at local/fork playbook paths |
| Connector / MCP display names in *our* docs | e.g. “Solis Bot” instead of “Bullet Bot” when we document Cursor/Claude connect steps |
| Code comments / AGENTS.md user-facing sentences | Prefer Solis when describing the product the user runs |

**Keep as-is unless a later decision says otherwise (interop / accuracy):**

| Keep | Why |
|---|---|
| Docker image `ghcr.io/bulletxyz/bullet-bots` | Runtime dependency; renaming breaks deploy |
| Crate / path names (`bb-strategy-sdk`, `bullet-bot-starter` folder, `skills/bullet-wasm-plugin/…`) | Upstream links + build; “never move” paths |
| Venue URLs (`bullet.xyz`, `app.bullet.xyz`, Trading API hosts) | Actual exchange the bot trades on |
| Protocol / config keys that literally require the venue id `bullet` | Wire format |
| Upstream Claude raw URLs on `github.com/bulletxyz/...` if we still offer “use upstream Claude skill” as a secondary link | Optional; Solis-default prompts should use **this fork’s** raw paths |

When copy must mention the venue for correctness (e.g. “trades on the Bullet perpetuals venue”), prefer: **“Solis bot on Bullet perpetuals”** once in setup docs, then **Solis** elsewhere — or “Solis” only in UI if product owners want zero “Bullet” in chrome (then keep venue name only in risk/legal footnotes). **Default for this plan:** replace standalone product naming “Bullet” → “Solis”; allow “Bullet” only for the **venue** when technically or legally required, and log that exception in §11.

**Security note:** Rebranding must not introduce real bot hosts, wallets, or tokens into copy. Claim links stay private.

---

## 3. Inventory — Claude surface (do not remove)

### 3.1 Playbooks & skills

| Path | Role |
|---|---|
| `DEPLOY-WITH-CLAUDE.md` | Railway Singapore deploy script for Claude + `railway-agent` |
| `skills/bullet-wasm-plugin/SKILL.md` | Build/test/upload/install plugin in Claude Code |
| `CLAUDE.md` → `@AGENTS.md` | Claude Code project pointer |
| `AGENTS.md` | Shared agent rules (money safety, no keys) |

### 3.2 User-facing site (GitHub Pages)

| Path | Role |
|---|---|
| `site/index.html` | “Run from Claude…” |
| `site/deploy/index.html` | Auto-open Claude Code with deploy prompt |
| `site/build/index.html` | Auto-open Claude Code with build prompt |
| `site/assets/page.js` | Sets `claude://` + `claude.ai/code?q=`; copies fixed prompt |
| `.github/workflows/pages.yml` | Publishes `site/` (comment mentions Claude deep links) |

### 3.3 Docs that mention Claude as primary agent

- `README.md` — trade / build steps
- `docs/DEPLOY.md` — “Reach it from Claude”
- `docs/INSTALL.md` — Claude upload path
- `docs/MAKE-A-STRATEGY.md` — Claude Code can do all of it
- `docs/AUTH.md` / `docs/API.md` — MCP OAuth as Claude’s agent token (factual; keep)

### 3.4 Runtime (out of scope for “delete”; optional later fork)

Bot image `ghcr.io/bulletxyz/bullet-bots` serves UI + `/mcp`. Not sourced in this starter. Cursor work uses the **same** MCP/API; no need to fork the image for dual-agent docs.

---

## 4. Proposed Cursor surface (add)

### 4.1 New playbooks / skills (parallel to Claude)

| Add | Mirrors | Notes |
|---|---|---|
| `DEPLOY-WITH-CURSOR.md` | `DEPLOY-WITH-CLAUDE.md` | Same Singapore / claim / paper rules; Railway via **CLI or Cursor MCP**, not Claude Directory connector |
| `skills/bullet-wasm-plugin-cursor/SKILL.md` **or** Cursor rule that points at shared steps | `skills/bullet-wasm-plugin/SKILL.md` | Prefer **shared core steps** + thin Cursor wrapper so build/hash/upload stay one source of truth; do **not** move or edit away Claude skill behaviour |
| `.cursor/rules/bullet-bot-starter.mdc` (or project rule) | `CLAUDE.md` / `AGENTS.md` | `@AGENTS.md` + Cursor MCP + never secrets |

Optional later: symlink or “include” shared fragment `skills/_bullet-wasm-plugin-core.md` included by both Claude and Cursor skills — only if it doesn’t break Claude’s raw GitHub URL consumers. Until then, **duplicate carefully** and keep a “parity checklist” in this plan (§11).

### 4.2 Site UX — Cursor default, Claude second

Keep existing `/deploy/` and `/build/` Claude pages **as-is** (or rename only with redirects — prefer **no rename**).

**Preferred structure:**

| Path | Role |
|---|---|
| `site/index.html` | Lead with Cursor; secondary “Prefer Claude Code?” → existing Claude flows |
| `site/deploy/index.html` | **Default:** Cursor prompt + copy + “Open in Cursor” / CLI snippet; **Secondary:** existing Claude CTAs (do not remove) |
| `site/build/index.html` | Same pattern for strategy build |
| `site/assets/page.js` | Extend: wire Cursor primary + Claude secondary; **never** read prompt from URL; **never** auto-navigate in a way that drops Claude option |

**Deep links:**

- Claude: keep `claude://code/new?q=…` and `https://claude.ai/code?q=…`.
- Cursor: prefer **copy prompt + instructions** (open repo in Cursor / run Cursor CLI). Only add `cursor://…` if verified on current Cursor desktop; otherwise document CLI as primary automation path to avoid broken CTAs.

**Cursor CLI example (prompt text fixed in HTML, same as box):**

```bash
# Illustrative — exact binary name/flags to confirm at implementation time
cd /path/to/bullet-bot-starter
# Paste the fixed deploy or build prompt into: Cursor Agent / CLI session in this directory
```

Do not embed API keys or bot URLs in the committed prompt. Prompts should only reference **raw GitHub (or local) playbook paths**.

### 4.3 README / docs — additive

- `README.md`: Cursor-first sections for deploy-assist, trade-via-MCP, build-plugin; Claude sections retained under “Or use Claude Code”.
- `docs/DEPLOY.md`: add “Reach it from Cursor” **beside** “Reach it from Claude” (MCP URL identical).
- `docs/INSTALL.md`: add “Built in Cursor” path (MCP upload or bot page *Add plugin*); keep Claude bullets.
- `AGENTS.md`: mention both agents; **do not** remove Claude path notes; add “never move” for new Cursor playbook if README/site link its raw URL.

---

## 5. Config changes (templates only — going forward)

All configs live as **examples** under the starter (or Solis overlay). Real values stay local / secret stores.

### 5.1 Cursor MCP (bot control plane)

Add a committed **example** (name TBD), e.g. `.cursor/mcp.json.example` or docs snippet:

```json
{
  "mcpServers": {
    "bullet-bot": {
      "url": "https://YOUR_BOT_HOST/mcp"
    }
  }
}
```

**Rules:**

- Never commit a filled `mcp.json` with a real hostname that is a private claim/deploy URL if the repo is public.
- Prefer user-local Cursor MCP UI / gitignored `.cursor/mcp.json`.
- Document that MCP OAuth token is an **agent** session (see `docs/API.md`), not owner; wallet still required for privileged actions.
- Optional docs MCP (read-only): `https://docs.bullet.xyz/~gitbook/mcp` — safe to document; no secrets.

### 5.2 Railway / deploy tooling

| Config | Guidance |
|---|---|
| Railway CLI | `railway login` locally; never commit `RAILWAY_TOKEN` |
| Cursor Railway MCP | Same as Claude’s connector intent; credentials via Cursor’s auth, not `.env` in git |
| Env for Docker | Document `BB_ALLOWED_WALLETS`, `BB_PUBLIC_HOST` in docs only; real values in host env / secret manager |

### 5.3 Cursor project rules

| File | Purpose |
|---|---|
| `.cursor/rules/…` or Solis rule | Mirror `AGENTS.md` safety; point to Cursor playbooks |
| `.cursorignore` (recommended) | Ignore `.env*`, `**/*secret*`, key material, `bb-data/`, local volumes |

### 5.4 Git hygiene (config policy)

Add/confirm ignore patterns (starter and/or Solis root):

- `.env`, `.env.*`
- `**/credentials*`, `**/*keypair*`, `**/*.pem`
- Local bot data dirs
- Filled MCP configs if they contain real hosts/tokens

**Going forward:** any new agent config lands as `*.example` first; this plan’s §11 logs the decision.

---

## 6. Security requirements (non-negotiable)

Apply to **Claude and Cursor** equally; encode in Cursor skill/rule and keep in `AGENTS.md`.

### 6.1 Never in chat, logs, commits, prompts, or MCP args

- Solana / venue **private keys**, seed phrases, mnemonic
- Bot trading key material (bot generates its own; user only sees **address**)
- Owner **session cookies**, device tokens, OAuth refresh tokens
- Railway / cloud **API tokens**, Render keys
- `.env` contents, wallet export JSON
- Full claim URLs with secrets if upstream treats claim codes as capabilities (treat claim links as **private**; README already says keep claim link private)

### 6.2 Agent behaviour

- Never ask the user to paste a private key or seed.
- Never print secrets “for debugging”.
- Paper first; never take a strategy live for the owner — owner wallet signs.
- Show plugin **sha256** before approve; match `just build` output.
- Prefer bot page *Add plugin* if MCP auth is unclear rather than inventing credential workarounds.

### 6.3 Prompt / site hardening (preserve Claude’s model)

- Fixed prompt text in HTML only (`page.js` already refuses URL-sourced prompts).
- Cursor CTAs must not accept `?q=` from the address bar to override the prompt.
- No `eval` of remote playbook content beyond fetching the documented raw guide URLs the user opted into.

### 6.4 MCP threat model (brief)

- Bot `/mcp` is powerful (propose changes, upload plugins). Connect only over **HTTPS** to a host the user owns.
- Revoke connections via bot page / `docs/API.md` connections endpoints if a laptop is compromised.
- Cursor and Claude as MCP clients are both **agents**, not owners — do not confuse OAuth with wallet ownership.

---

## 7. Implementation phases

### Phase 0 — Plan approval (this doc)

- [x] Confirm Cursor-default / Claude-second UX
- [x] Confirm whether Cursor deep links are required or copy+CLI is enough for v1 → **copy + CLI**
- [x] Confirm skill strategy: wrapper vs shared core fragment → **duplicate Cursor skill** (parity note)
- [x] Confirm branding: user-facing “Bullet” → “Solis”; venue “Bullet” only where required (§2.1)

### Phase 1 — Playbooks (no site break)

- [x] Add `DEPLOY-WITH-CURSOR.md` (duplicate intent of Claude deploy script; Railway CLI/MCP wording; **Solis** product naming)
- [x] Add Cursor skill or rule for WASM plugin (parity with Claude skill steps 1–6; Solis naming in user-facing lines)
- [x] Extend `AGENTS.md` with Cursor pointers **without** removing Claude “never move” paths; Solis product wording where user-facing
- [x] Add MCP / `.cursorignore` **examples** + security bullets in docs (connector display name **Solis Bot** in our docs)
- [x] Rebrand Claude playbook *user-visible* strings to Solis only if we are editing copies for this fork — **do not delete** Claude files; prefer additive Solis-titled sections or fork-local wording while keeping Claude flow intact

### Phase 2 — Site default flip (additive) + Solis chrome

- [x] Update `site/index.html` lead copy (Cursor default, Claude secondary; **Solis** not Bullet product name)
- [x] Update `site/deploy/` and `site/build/` to show Cursor primary; keep Claude buttons/prompts; Solis in titles/prompts/aria
- [x] Ensure Bullet logo/wordmark stays removed/commented; favicon not Bullet-branded
- [x] Extend `page.js` for dual CTAs without URL prompt injection
- [ ] Smoke-test static serve of `site/` (phone/tablet/desktop CSS already in `page.css`) — manual

### Phase 3 — README & docs

- [x] Cursor-first README sections; Claude “Or use…” retained; product name **Solis** throughout user docs
- [x] `docs/DEPLOY.md`, `docs/INSTALL.md`, `docs/MAKE-A-STRATEGY.md` additive Cursor paragraphs; Solis branding per §2.1
- [x] Sweep user-facing markdown/HTML under `src/bullet-bot-starter/` for leftover product “Bullet” → “Solis” (exclude technical keep-list in §2.1)
- [x] Update pages workflow comment if needed (still publishes whole `site/`)

### Phase 4 — Verify

- [x] Claude paths still work unchanged (deploy prompt URL, skill raw URL, `claude://`)
- [x] Cursor IDE can follow deploy + build playbooks (files present)
- [x] Cursor CLI can run the same prompts in-repo (documented on site/README)
- [x] MCP connect attempt documented; fallback to bot page documented
- [x] No secrets in git (`git status` / scan for `.env`, tokens)
- [x] User-facing site/docs say **Solis**; no Bullet logo; remaining “Bullet” only on §2.1 keep-list (or logged exceptions)

---

## 8. Explicit non-changes

- Do not delete or rename `DEPLOY-WITH-CLAUDE.md` or `skills/bullet-wasm-plugin/SKILL.md`.
- Do not remove Claude site CTAs or `claude://` behaviour.
- Do not require users to drop Claude to use Cursor.
- Do not put real bot hosts, wallets, or tokens in this plan or in committed configs.
- Do not claim venue Trading API MCP exists — ops MCP is the **bot** `/mcp` only; docs MCP is docs-only.
- Do not rename technical keep-list items in §2.1 (image, crates, venue API hosts) as part of “Solis branding” without an explicit follow-up decision.
- Do not delete Claude functionality while applying Solis copy — reword user-facing strings; keep flows.

---

## 9. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Drift between Claude and Cursor skills | Parity checklist in §11; shared core later if safe |
| Broken `cursor://` links | v1 = copy prompt + CLI/IDE instructions |
| MCP OAuth differs in Cursor | Document fallback: bot page Add plugin + `/api/v1` |
| Public Pages site + fork raw URLs | Keep prompts pointing at **this fork’s** raw paths when forked; never bake secrets into prompts |
| Agent over-shares claim/deploy URLs | Instruct: claim links private; prefer user opens logs themselves |
| Blind “Bullet” → “Solis” breaks deploy/build | Follow §2.1 keep-list; grep + manual review before mass replace |
| User confuses Solis product with venue | One clear line: Solis bot trades on Bullet perpetuals (if venue name kept) |

---

## 10. Success criteria

1. New user can deploy (or be guided), build a plugin, and install on paper using **only Cursor or Cursor CLI**, without Claude.
2. Existing Claude buttons, playbooks, and skills still work end-to-end.
3. Repo scan shows no private keys, `.env`, API tokens, or filled secret configs committed.
4. Security rules appear in both Claude (`AGENTS.md` / Claude skill) and Cursor (rule/skill) surfaces.
5. User-facing site and docs present **Solis** (no Bullet logo/wordmark); product copy uses Solis; remaining “Bullet” only per §2.1 or §11 exceptions.

---

## 11. Living log — config & decisions (append going forward)

| Date | Decision / config change | Security note |
|---|---|---|
| 2026-11-26 | Plan created: Cursor default, Claude second; duplicate not replace | Secrets only via local/auth; examples use placeholders |
| 2026-11-26 | Branding: remove Bullet branding; user-facing “Bullet” → “Solis” for now; venue/tech keep-list in §2.1 | No secrets in rebrand copy; claim links stay private |
| 2026-11-26 | Implemented Phases 1–4: `DEPLOY-WITH-CURSOR.md`, `skills/bullet-wasm-plugin-cursor/`, `.cursor/rules`, `.cursor/mcp.json.example`, `.cursorignore`, site Cursor-default + Claude secondary, README/docs | Placeholders only; Claude artifacts retained |
| 2026-11-27 | Added §13 strategies out of the box; §14 Render button → own GitHub repo (not bulletxyz) | Claim links private; MCP host only in local config |
| 2026-11-27 | Ported Cursor/Solis work into dedicated fork `witwiki/bullet-bot-starter`; plan at `docs/cursor-default-plan.md`; Render badge → witwiki | Placeholders only; no secrets; Claude artifacts retained |
| | | |

---

## 12. Suggested first implementation prompts (for Agent mode later)

When executing Phase 1+, agents must:

1. Read this plan (`docs/cursor-default-plan.md`) and root `AGENTS.md`.
2. Add files; do not delete Claude artifacts.
3. Refuse to write real secrets into any file.
4. Apply §2.1 Solis branding on user-facing copy; do not mass-rename technical keep-list paths/images/APIs.
5. Update §11 of this plan when a config template, UX default, or branding exception changes.

---

## 13. Strategies out of the box

Two kinds ship with this starter / the public bot image:

- **Built-ins** — already inside `ghcr.io/bulletxyz/bullet-bots`; switch on a running bot (no WASM upload).
- **Example plugins** — in this repo under `strategies/`; build WASM → install → wallet approve.

| Strategy | Kind | Description | How to run / “deploy” |
|---|---|---|---|
| **avellaneda-stoikov** (market maker) | Built-in | A–S quotes around a reservation price; inventory skew. Default starter on a fresh bot. | Bot starts on paper with MM. Switch later via bot page or Cursor MCP `propose_change` / `apply_change` with strategy `avellaneda-stoikov` (+ settings). Wallet signs when required. |
| **grid** | Built-in | Futures grid on one Bullet market; range/levels can be derived. | Set strategy to `grid`, configure `[strategies.grid]` (e.g. `amount_usd`, `direction`, `range`). Paper first; wallet for go-live / loosening. |
| **rsi-momentum** | Built-in | Wilder RSI on one market; mark candles; crossing entries. | Set strategy to `rsi-momentum`, configure `[strategies.rsi-momentum]`. Paper first. |
| **funding-arb** | Built-in | Bullet × Hyperliquid funding arb (`Intent::Targets`; bot executor hedges). | Set strategy to `funding-arb`, complete HL key onboarding, configure `[strategies.funding-arb]`. Paper first. |
| **simple-funding** | Built-in | Bullet-only dollar-neutral funding basket (not price-neutral). | Set strategy to `simple-funding`, configure `[strategies.simple-funding]`. Live needs explicit `daily_loss_usd`. Paper first. |
| **ladder** | Example plugin | Resting buy/sell ladder around mid; retries / unknown outcomes. | `just test` → `just build ladder` → upload (Cursor MCP or bot page *Add plugin*) → wallet approve → paper with `plugin:ladder@<sha256>`. |
| **sma** | Example plugin | SMA on candles; **places no orders** (indicator starter). | `just build sma` → install/approve as above → `plugin:sma@<sha256>` on paper. |

### Practical flow

| Goal | Steps |
|---|---|
| Own a bot | Render / Railway / Docker → claim link → paper |
| Use a built-in | Bot page or Cursor: catalog/`describe` → `propose_change` / `apply_change` → paper → wallet for live |
| Use ladder/sma | Cursor skill `skills/bullet-wasm-plugin-cursor/SKILL.md` → build → install → approve → paper |

Never paste private keys. Keep claim links private.

---

## 14. Render deploy from this fork (`witwiki/bullet-bot-starter`)

### Done

| Item | Value |
|---|---|
| GitHub repo | https://github.com/witwiki/bullet-bot-starter |
| `render.yaml` | at repository **root** |
| README `render-deploy` | `https://render.com/deploy?repo=https://github.com/witwiki/bullet-bot-starter` |

Click **Deploy to Render** in the README while logged into Render → Singapore → claim from logs → paper.

### What the button does

```text
https://render.com/deploy?repo=https://github.com/witwiki/bullet-bot-starter
```

Render clones **this** fork and applies `render.yaml`. It does **not** use `bulletxyz/bullet-bot-starter` for the Blueprint.

**Runtime image (unchanged on purpose):** `ghcr.io/bulletxyz/bullet-bots:latest` — this repo supplies Blueprint/docs/Cursor playbooks; the trading binary remains the published upstream image. Solis site branding is not the live bot GUI inside that image.

### Security

- Never commit `.env`, filled `.cursor/mcp.json`, private keys, seed phrases, Railway/Render tokens, or claim URLs with codes.
- Use `.cursor/mcp.json.example` → local gitignored `.cursor/mcp.json` with `YOUR_BOT_HOST` only after claim.
- Keep the claim link private; wallet signs ownership and go-live.

### Checklist

- [x] Own GitHub repo with `render.yaml` at root (`witwiki/bullet-bot-starter`)
- [ ] Solis / Cursor changes pushed to `origin/main` (do this after reviewing the port)
- [x] README `render-deploy` points at `witwiki/bullet-bot-starter` (not `bulletxyz`)
- [ ] Render region Singapore; disk at `/data` (verify in Render dashboard after deploy)
- [ ] Claim link kept private
