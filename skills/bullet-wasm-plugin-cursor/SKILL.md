---
name: bullet-wasm-plugin-cursor
description: Build and install a Solis bot strategy plugin (a WASM file) in Cursor or Cursor CLI. The agent writes it from the bullet-bot-starter template, tests and builds it, and uploads it to the bot, where the owner approves it. Use when the user wants a strategy the bot doesn't have, or to build, update or install a plugin. Claude Code users should use skills/bullet-wasm-plugin/SKILL.md instead (keep that file).
---

# Build and install a Solis strategy plugin (Cursor)

A plugin is a small Rust crate built to `wasm32-wasip2`. You build it here in **Cursor** (IDE Agent
or Cursor CLI), upload it to the Solis bot, and the owner approves its fingerprint (its sha256).
Nothing runs until they do, and it starts on paper. The Solis bot trades on Bullet perpetuals.

Never ask for, accept or print a private key, seed phrase, token, `.env`, Railway/Render key or
OAuth secret. Never take a plugin live: going live is the owner's signed change.

**When you give the user steps:** numbered, one action per step, the action first; the fewest words;
caveats after, one line, or not at all; never open with what can't be done. Put a link straight to
the page beside each step list, filled in yourself (the bot's page is `https://<host>/`): never a
placeholder for them to fill. Where no link exists, say so in one line.

Parity with the Claude skill (`skills/bullet-wasm-plugin/SKILL.md`): keep build/test/upload steps
aligned when either file changes.

## 1. Get the code and the toolchain

Use this checkout (the user's Solis fork of `bullet-bot-starter`). Read `docs/SDK.md`, the template
and the examples from the tree, not file by file over the web:

```sh
cd bullet-bot-starter   # this repository
rustup toolchain install    # the Rust rust-toolchain.toml pins, with wasm32-wasip2, rustfmt, clippy
```

No `rustup`? Install it from https://rustup.rs. No `just`? The justfile shows the plain commands.

## 2. Pick the strategy and write it

If the user hasn't said what it should do, ask, in their words. Unless they want something else,
start from the template: one buy under the mid and one sell over it, moved with the mid, within a
largest position.

```sh
just new my-strategy      # strategies/my-strategy/ from templates/strategy
```

The folder name is the plugin's name: `Describe::NAME` must be the same. Bump `version` in its
`Cargo.toml` for every change. No I/O, clock, randomness or `tracing`: time is `View::now_ms`. Never
return `Reply`, `Persist`, `ClosePosition`, `SetLimits`, `StandDown` or `Targets`: they are the bot's built-ins' only,
and a plugin that returns one faults (`CancelOwn` crosses as `CancelAll`, `Notify` is dropped). More to copy from:
`strategies/ladder/` (retries, unknown outcomes, venue reads) and `sma` (past candles; up to 999 bars at
start).

Need `bb-strategy-support` (`capped_ioc_price`, `close_reference`, `ClientIdIssuer::own`) or another
crate? Add it to the strategy's `Cargo.toml`, then run `cargo update --workspace --offline` before
any `--locked` command (`just test` and `just lint` use `--locked`, and fail until the lock has it).

## 3. Test and lint

```sh
cargo fmt --all
just test
just lint
```

The lints are strict: every warning fails. Expect:

- `unwrap`, `expect`, `panic!`, `todo!`, `dbg!`: use `?`, `let ... else`, `.get()`, `.ok_or(...)`
  (tests may unwrap).
- `+ - * /` on numbers (`arithmetic_side_effects`): use `checked_add`, `checked_mul`,
  `saturating_sub`; on `Decimal`, `checked_*` and handle `None`.
- an `#[allow]` without a reason: use `#[expect(lint, reason = "...")]`.
- pedantic style: `as` casts (use `try_from` or `From`), `needless_pass_by_value`, missing
  backticks in doc comments, `too_many_lines`, `float_cmp`, identical match arms, redundant clones.

## 4. Build it

```sh
just build my-strategy    # dist/my-strategy.wasm, its .sha256, and a table of name, version, hash
```

The build refuses a file whose name or version label is not the folder's name and the
`Cargo.toml` version. Note the hash. Show the owner the same sha256 before they approve.

## 5. Upload it to the bot

First check this session can reach the bot (local Cursor / CLI on the user's machine normally can).

**Find the bot's address.** Call the bot's `setup` tool and take the host of `connect.mcp_url`.
No bot tools in this session? Ask the user once to paste their bot's page URL and take its host.
Never ask for keys.

**Test it.** `curl -sS -o /dev/null -w '%{http_code}' https://<host>/health`. Any normal HTTP status
means it is reachable: carry on and say nothing about it.

**Upload (MCP preferred):**

1. Call the bot's `plugin_upload_link` with `{name, version, size, sha256}` (`size` is the file's
   byte count, `wc -c < dist/my-strategy.wasm`). It returns `{url}`, good for 10 minutes and one
   upload.
2. `curl --upload-file dist/my-strategy.wasm '<url>'` (quote the url).
3. The answer has the sha256 the bot computed: check it equals yours. If not, stop and rebuild.
4. Call `install_plugin` with that sha256: the owner approves on the bot page / sign link. Their
   wallet signs `approve plugin <name> v<version> sha256 <hash>`; they should see the same hash.
   Don't go on until they have.

**No bot tools in this session?** Send the user one of these (the first that fits):

1. Add Cursor MCP for Solis Bot: HTTP `https://<bot domain>/mcp` (copy from
   `.cursor/mcp.json.example` — fill locally; do not commit real hosts/tokens). Then retry upload.
2. On [your bot's page](https://<host>/), click *Add plugin* (at the bottom) and pick the `.wasm`.

A plugin someone published at a public https link installs with `install_plugin_from_url` and its
sha256 instead.

## 6. Start it on paper

Find it with the `plugins` tool, then switch with `propose_change` and `apply_change`: the
strategy is `plugin:<name>@<sha256>`. Check what it needs with `describe` or `strategies` first.
Settings must have the right types or the instance crashes:

- numbers as numbers (`10`, `0.5`), not strings;
- booleans as `true` / `false`, never the string `"true"`;
- the market in a list (`["BTC-USD"]`), not a bare string.

Stay on paper. Read `paper_report` after a while and tell the owner how it did. Going live is only
ever their signed change, and they choose it.

### Already live? Run it next to it on paper

If the bot's instances are live, add the plugin as another instance on a free
sub-account (`create_instance`, paper, the live one untouched):

```json
{"id": "<name>-paper", "strategy": "plugin:<name>@<sha256>", "symbols": ["ETH-USD"],
 "params": {"max_position": "0.5", "daily_loss_usd": "20"},
 "plugins": {"<name>": {"<setting>": 1}}}
```

- `symbols` is the market. Choose one no other instance trades, or the owner signs
  `account.same_symbol` = `allow` (`propose_change`).
- `params` are the instance's own limits. The plugin's own settings go under `plugins.<name>`.
- Needs the owner's signature or their `agent_manages_instances` unlock, and a free sub-account.

Never switch a live instance to a plugin that hasn't run on paper.

## A new version

Change it, bump `version`, test, build and upload it the same way. After the owner approves it,
move the instance with `apply_change` `{instance, set: {strategy: "plugin:<name>@<new sha256>"}}`;
its settings carry over.

Ask the user where they want to keep the source and each `.wasm` with its sha256: a plugin they
lose can't be checked or rolled back to.

## Or use Claude Code

Same build: [`skills/bullet-wasm-plugin/SKILL.md`](../bullet-wasm-plugin/SKILL.md).
