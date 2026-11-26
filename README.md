# Solis bot starter

Your own **Solis** trading bot on [Bullet](https://bullet.xyz) perpetuals, run from **Cursor** (or
Cursor CLI) by default — Claude Code remains supported — and the kit to write your own strategies
for it.

## 1. Get your bot

### Deploy with Cursor (default)

In Cursor (or Cursor CLI), open this repository and send:

```text
Deploy and set up my Solis trading bot for me. Follow DEPLOY-WITH-CURSOR.md in this repository.
```

Or open the [deploy page](site/deploy/) and copy the Cursor prompt. Never paste private keys or
tokens into chat.

### Or use Claude Code

```text
Deploy and set up my Solis trading bot for me. Follow this guide: https://raw.githubusercontent.com/witwiki/bullet-bot-starter/main/DEPLOY-WITH-CLAUDE.md
```

Claude's playbook file [`DEPLOY-WITH-CLAUDE.md`](DEPLOY-WITH-CLAUDE.md) is unchanged and must not be
removed.

### Deploy to Render

This badge deploys **this** repository (`witwiki/bullet-bot-starter`), not upstream
`bulletxyz/bullet-bot-starter`. Plan: [docs/cursor-default-plan.md](docs/cursor-default-plan.md) §14.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)][render-deploy]

[render-deploy]: https://render.com/deploy?repo=https://github.com/witwiki/bullet-bot-starter

1. **Click Deploy to Render** and approve the paid service. Render starts your bot in Singapore.
2. **Open Logs** for `bullet-bot` in Render and look for **Open your bot to make it yours**.
3. **Open that link** and use your Solana wallet to claim your bot.
4. **Choose Paper trading** to try it without funding it.

Keep the claim link private. Never paste private keys, seed phrases, `.env` files or cloud tokens
into Cursor, Claude or Render. Connect Cursor (MCP) or Claude from your bot’s page if you want to
manage it from chat — copy `.cursor/mcp.json.example` to a **local** `.cursor/mcp.json` (gitignored)
and fill `YOUR_BOT_HOST` yourself.

Note: `render.yaml` still runs `ghcr.io/bulletxyz/bullet-bots:latest`. This GitHub repo supplies the
Blueprint; the bot binary is that published image.

### Or deploy directly on Railway

**Set Singapore before you deploy.** The template uses your workspace’s preferred region.

1. **Open [Railway workspace settings](https://railway.com/workspace)** for the workspace you’ll use.
2. **Set Preferred Deployment Region** to **Southeast Asia (Singapore)** and click **Update Region**.
3. **Click Deploy to Railway** below and choose that same workspace.
4. **Verify Singapore** for both the service and its `/data` volume before claiming the bot.
5. **Open Logs** for `bullet-bot` and look for **Open your bot to make it yours**.
6. **Open that link** and use your Solana wallet to claim your bot.
7. **Choose Paper trading** to try it without funding it.

[![Deploy to Railway][railway-badge]][railway-deploy]

[railway-badge]: https://img.shields.io/badge/Deploy%20to-Railway-0B0D0E?logo=railway&logoColor=white
[railway-deploy]: https://railway.com/deploy/bullet-bot

Rather run it yourself? [Run it with Docker](docs/DEPLOY.md).

## 2. Trade

On paper the bot trades on Bullet's real prices and sends no order. Connect the bot MCP in Cursor
(see [`.cursor/mcp.json.example`](.cursor/mcp.json.example) — fill locally; do not commit real
hosts), or use the bot page. Then ask:

- "How's my bot doing?"
- "Stop if it loses $10 today."
- "Go live with $100." Your wallet signs it, and you can go back to paper anytime.

Or use Claude with the same MCP URL / bot page.

Built in: the market maker (start here), grid and RSI momentum.

## 3. Make your own strategy

### With Cursor (default)

Paste into Cursor / Cursor CLI (or copy from the [build page](site/build/)):

```text
Build a strategy plugin for my Solis bot and install it on paper. Follow skills/bullet-wasm-plugin-cursor/SKILL.md in this repository.
```

1. Connect your bot MCP in Cursor first (or use the bot page *Add plugin*).
2. Say what your strategy should do. Cursor builds it from this repo's template.
3. Approve the plugin with your wallet. It starts on paper.

### Or use Claude Code

[![Build a strategy with Claude Code][badge2]][build]

[badge2]: https://img.shields.io/badge/Build%20a%20strategy-Claude%20Code-D97757?logo=claude&logoColor=white
[build]: site/build/

```text
Build a strategy plugin for my Solis bot and install it on paper. Follow this guide: https://raw.githubusercontent.com/witwiki/bullet-bot-starter/main/skills/bullet-wasm-plugin/SKILL.md
```

The Claude skill [`skills/bullet-wasm-plugin/SKILL.md`](skills/bullet-wasm-plugin/SKILL.md) is
unchanged and must not be removed.

By hand instead: [Make a strategy](docs/MAKE-A-STRATEGY.md), then [install it](docs/INSTALL.md).

## How your money stays safe

- **Paper first.** Until you go live, no order is sent.
- **It can't withdraw.** The bot trades with its own key, which can place orders on your Bullet
  account and never move money out. You can remove it any time.
- **Your wallet decides.** Going live, raising limits and new strategy code need your wallet's
  signature.
- **Hard limits.** A largest position and a daily loss stop hold for every strategy, yours too.
- **No secrets in chat.** Never paste private keys, seed phrases, `.env` files or cloud API tokens
  into Cursor or Claude.

## What's here

| Folder | What |
|---|---|
| [strategies/](strategies/) | Example plugins: [ladder](strategies/ladder/), [sma](strategies/sma/) |
| [strategies/](strategies/) | The bot's built-ins (grid, RSI momentum, Avellaneda-Stoikov, funding), not plugins |
| [templates/strategy/](templates/strategy/) | What a new strategy starts from |
| [sdk/](sdk/) | The strategy SDK ([cheat sheet](docs/SDK.md)) |
| [DEPLOY-WITH-CURSOR.md](DEPLOY-WITH-CURSOR.md) | Deploy guide for Cursor / Cursor CLI (default) |
| [DEPLOY-WITH-CLAUDE.md](DEPLOY-WITH-CLAUDE.md) | Deploy guide for Claude (second option; keep) |
| [skills/bullet-wasm-plugin-cursor/](skills/bullet-wasm-plugin-cursor/SKILL.md) | Cursor plugin build/install guide |
| [skills/bullet-wasm-plugin/](skills/bullet-wasm-plugin/SKILL.md) | Claude plugin build/install guide (keep) |
| [docs/cursor-default-plan.md](docs/cursor-default-plan.md) | Living plan: Cursor default, Solis branding, strategies, Render |

## Risk

> This is software that trades real money: you can lose money, and the losses are yours. Start
> small, on paper. Bullet's terms apply to anything you trade there. The bot's key can never
> withdraw, but it trades your whole Bullet account, so a loss can reach all of it.

Licensed under [Apache-2.0](LICENSE). No warranty of any kind. Not financial advice.
