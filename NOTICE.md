# CaprineModern

CaprineModern is a personal, modernised fork of [Caprine](https://github.com/sindresorhus/caprine)
by Sindre Sorhus and the Caprine contributors, used under the MIT License (see `license`).

All credit for the original application goes to Sindre Sorhus and the Caprine contributors.

Differences from upstream Caprine:

- Separate app identity (`CaprineModern`, `com.thanhng.caprinemodern`) and therefore a separate
  user data directory, so it never clashes with an installed Caprine.
- No automatic updates: `electron-updater` is removed and no publish feeds are configured.
- Updated Electron and dependencies; native macOS title bar instead of hashed-class drag regions.
