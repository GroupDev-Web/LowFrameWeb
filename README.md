# LowFrameWeb

Official LowFrame website collection.

## Sites

- `main/` — LowFrame page selector.
- `smp/` — LowFrame SMP and SMP-only announcements.
- `anarchy/` — LowFrame Anarchy and Anarchy-only announcements.
- `arena-pvp/` — LowFrame Arena PvP and Arena-only announcements.
- `news/` — Category-based LowFrame News and the owner-protected announcement admin.

Each site is a standalone Vinext/Cloudflare Worker application. The News site owns announcement storage; the game-mode sites consume its public, read-only feed and filter announcements by category.

## Server join methods

- Java: `play.mc-lowframe.org`
- Bedrock: `54.39.152.135`, port `8045`
- Console: add `LowFrame MC` as a friend, including the space
- Eaglercraft: `eagler.mc-lowframe.org`
