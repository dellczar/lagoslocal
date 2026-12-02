# Design reference files

One file per mockup screen from the Lagos Local design canvas. Open the matching file before building a screen.

**What these are:** design mockups in a canvas-editor format. The HTML inside `<x-dc>` holds the layout, inline styles (colors, sizes, spacing) and wording. The `<script>` block at the bottom holds the sample data shown in lists. They will not run on their own (they rely on the canvas editor's `support.js`).

**How to use them:** read the markup and rebuild each screen as React + Tailwind components in the Next.js app. Copy layout, colors, spacing and copy. Replace sample data with real data from Supabase. `{{name}}` placeholders, `<sc-for>` (a loop) and `<sc-if>` (a condition) map to normal React `.map()` and conditional rendering.

| File | Screen | Route | Phase |
|---|---|---|---|
| `Login.dc.html` | Log in with WhatsApp (phone step + code step) | `/login` | 1 |
| `Onboarding.dc.html` | Pick neighbourhoods, follow businesses | `/welcome` | 1 |
| `Mobile.dc.html` | **Home feed (main reference for app shell, header, bottom nav)** | `/` | 0 + 2 |
| `BizProfile.dc.html` | Business profile with Posts / Reviews / Menu / Info tabs | `/b/[slug]` | 2 |
| `PostPick.dc.html` | New post, step 1: type + photos | `/post/new` | 3 |
| `PostDetails.dc.html` | New post, step 2: caption, tags, audience, cross-post | `/post/new/details` | 3 |
| `PostDone.dc.html` | New post, step 3: live | `/post/new/done` | 3 |
| `BizSecurity.dc.html` | Business security settings | `/biz/security` | 4 |
| `ConfirmItsYou.dc.html` | Step-up check + 24h hold confirmation | `/biz/confirm` | 4 |
| `Reels.dc.html` | Full-screen vertical reels | `/reels` | 5 |
| `Play.dc.html` | Battles, giveaways, Lagos Passport, quiz | `/play` | 5 |
| `ConnectSocials.dc.html` | Connect Instagram / WhatsApp / Facebook / TikTok | `/biz/socials` | 6 |
| `Main.dc.html` | Desktop home (older green/orange style — **restyle to yellow/black tokens**) | `/` at desktop widths | 8 |

Not designed yet (build from the descriptions in CLAUDE.md): Explore + map, customer profile, notifications, admin dashboard, Rep mode, business insights, add-to-home-screen prompt.

Notes:
- Mockups are drawn at 390 × 844 (or taller for scrolling screens). In the real app, follow the full-screen rules in CLAUDE.md Section 4 (`100dvh`, safe-area insets) rather than fixed pixel heights.
- Image areas are solid-colour placeholders labelled with what goes there.
- Prices and addresses marked `[PRICE]` / `[STREET ADDRESS]` are to be filled from real data.
