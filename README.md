# LowFrameWeb

LowFrame network websites, ready to run as standard Next.js applications.

- `/` — LowFrame home
- `/smp` — LowFrame SMP
- `/anarchy` — LowFrame Anarchy
- `/arena-pvp` — LowFrame Arena PvP
- `/news` — LowFrame News
- `/news/admin` — password-protected news administration

## Running a website

Run `npm install`, then `npm run dev` from the repository root or the desired website folder. Production deployments use `npm run build` and `npm start`.

Set the `ADMIN_PASSWORD` environment variable for the news website. Admin access is disabled until a password is configured. Announcement data is saved to `news/data/announcements.json` by default; set `ANNOUNCEMENTS_FILE` to change its location.

## Join LowFrame

- Java: `play.mc-lowframe.org`
- Bedrock: `54.39.152.135`, port `8045`
- Console: add `LowFrame MC` as a friend
- Eaglercraft: `eagler.mc-lowframe.org`
