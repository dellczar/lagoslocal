# Lagos Local — Build Plan for Claude Code

A mobile-first social directory for Lagos businesses. Customers browse a feed of posts, reels and deals by neighbourhood, follow businesses, and message them on WhatsApp. Businesses post once and appear everywhere.

**How to use this file:** this file is `CLAUDE.md` in the project root, so Claude Code reads it every session. Build one phase at a time, in order. Finish each phase's checklist before moving on.

**Design reference:**
- `/design/` folder: one HTML file per mockup screen (see `/design/README.md`). Read the matching file before building a screen and copy its layout, colors, spacing and wording. These are reference mockups, not production code: rebuild them as React + Tailwind components.
- Live canvas (owner's link): https://claude.ai/artifact/YVBLjs8pCM3sr6tssn2quA
- Sample names, prices, ratings and counts in the mockups are placeholders. Use seed data, not hard-coded values.

---

## 0. Before you start (owner checklist)

Create these accounts and keep the keys in `.env.local` (never commit them):

- [ ] GitHub repo (private)
- [ ] Vercel account linked to the repo
- [ ] Supabase project (URL, anon key, service role key)
- [ ] Twilio account with a **Verify** service, WhatsApp channel enabled, and SMS for Nigeria (+234) enabled
- [ ] Google Cloud OAuth client (for "Continue with Google")
- [ ] Domain name (and matching Instagram/TikTok/Facebook handles)
- [ ] Meta developer account (later, Phase 6: Instagram/Facebook import)
- [ ] Payment provider account, e.g. Paystack or Flutterwave (later, Phase 6)
- [ ] App icon: 192px, 512px, and a 512px maskable version

`.env.local` template:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_VERIFY_SERVICE_SID=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_SITE_URL=
```

(Twilio and Google keys go into the Supabase Auth dashboard too.)

---

## 1. Product rules (read first)

- **Mobile first.** Design and build at 390px wide first. Desktop is a widened mobile layout, built last.
- **Web first, app later.** Ship as a Progressive Web App (PWA). Keep business logic out of UI components so the app can later be wrapped with Capacitor or rebuilt in React Native/Expo.
- **Fills the phone screen top to bottom** (see Section 4).
- **WhatsApp is the main action** everywhere a customer would contact a business.
- **Light on data.** Many users are on expensive mobile data. Compress images, lazy-load media, never autoplay video on cellular.
- **No passwords.** Login is a one-time code sent on WhatsApp.

---

## 2. Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Backend | Supabase (Postgres, Auth, Storage, Row Level Security) |
| Login codes | Supabase phone auth with **Twilio Verify**, WhatsApp channel (SMS fallback) |
| Passkeys | WebAuthn (e.g. SimpleWebAuthn) for business owners |
| Images/video | Supabase Storage; resize/compress on upload; serve WebP |
| Hosting | Vercel (or similar) |
| PWA | next-pwa or a hand-written service worker + `manifest.json` |
| Payments (Phase 6) | A Nigerian provider such as Paystack or Flutterwave (confirm fees and API before building) |

Folder layout:

```
/app            routes (screens)
/components     UI components (no business logic)
/lib            business logic, Supabase queries, auth helpers
/lib/rules      security rules (24h hold, step-up checks)
/public         icons, manifest
/supabase       migrations, seed data, RLS policies
```

---

## 3. Design tokens

```css
:root {
  --yellow: #F6C90E;   /* danfo yellow — brand, headers, primary highlights */
  --ink: #111111;      /* text, dark buttons */
  --ground: #F4F3EF;   /* page background */
  --card: #FFFFFF;
  --line: #E4E2DC;     /* borders */
  --muted: #5C5A54;    /* secondary text (passes contrast on white) */
  --whatsapp: #1F9E55; /* WhatsApp buttons, "Open now" dots only */
  --danger: #B3270F;   /* report, log out everywhere */
}
```

- **Fonts:** Bricolage Grotesque (headings, 600–800) and Inter (body, 400–700), from Google Fonts.
- **Radius:** 12–16px on cards and buttons; 999px on pills.
- **Touch targets:** at least 44px tall.
- **Icons:** simple stroke SVG icons. No emoji in UI.
- **Social badges:** show platform initials (IG, FB, TT, WA) on colored squares, not official logos, unless you follow each brand's logo guidelines.

---

## 4. Full-screen mobile setup (do this in Phase 0)

**Limit:** in a normal browser tab the address bar cannot be hidden. The site becomes truly full screen only when added to the home screen (standalone mode). Build an "Add to home screen" prompt (Phase 5).

### 4.1 `app/layout.tsx` head tags

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#F6C90E">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/icons/icon-192.png">
```

### 4.2 `public/manifest.json`

```json
{
  "name": "Lagos Local",
  "short_name": "Lagos Local",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#F6C90E",
  "theme_color": "#F6C90E",
  "start_url": "/",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### 4.3 Global CSS

```css
html, body { margin: 0; height: 100%; background: var(--ground); }

/* Use dvh, never vh: 100vh breaks when the mobile browser bar shrinks/grows */
.app-shell {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

/* Header color runs behind the status bar; content stays below the notch */
.app-header {
  position: sticky; top: 0; z-index: 20;
  background: var(--yellow);
  padding-top: calc(16px + env(safe-area-inset-top));
}

/* Middle scrolls */
.app-content { flex: 1; }

/* Bottom nav pinned, clear of the iPhone home bar */
.bottom-nav {
  position: sticky; bottom: 0; z-index: 20;
  background: #fff;
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
}

/* Screens that fill the whole phone */
.fullscreen { height: 100dvh; overflow: hidden; }  /* Reels, Login */

/* Left/right safe areas in landscape */
.app-shell {
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}
```

### 4.4 Rules

- Every screen uses `.app-shell`. Feed-type screens: header + scrolling content + bottom nav.
- Reels and Login use `.fullscreen` and draw edge to edge (video/yellow behind status bar).
- Never put a fixed element at `top: 0` or `bottom: 0` without the matching `env(safe-area-inset-*)` padding.
- Max content width on larger screens: 480px centered for mobile layouts until desktop is built.

**Checklist:** on an iPhone and an Android phone, added to home screen: no browser bar, yellow behind status bar, nothing under the notch, bottom nav clear of the home bar, no white gap at bottom when scrolling.

---

## 5. Screens (match canvas artboards)

| Route | Canvas artboard | Notes |
|---|---|---|
| `/login` | Log in with WhatsApp | Phone (+234 prefilled) → code screen. "Text me instead", "Continue with Google". |
| `/welcome` | Onboarding — pick your Lagos | Pick neighbourhoods (multi-select), follow suggested businesses. |
| `/` | Home feed — mobile | Neighbourhood switcher, stories, posts, reels strip, deal cards, reviews. |
| `/reels` | Reels — full screen | Vertical swipe, Following / neighbourhood / All Lagos tabs, LIVE badge, Directions + Order. |
| `/play` | Play | Battle of the week (vote), giveaway, Lagos Passport stamps, daily quiz, streak. |
| `/b/[slug]` | Business profile | Cover, follow/WhatsApp/directions, highlights, deal, tabs: Posts, Reviews, Menu, Info. Public and indexable by Google. |
| `/post/new` | Post 1 — pick photos | Post type (Update, Deal, New item, Event), pick/take photos, "send via WhatsApp" fallback. |
| `/post/new/details` | Post 2 — add details | Caption, quick tags, audience, "Also post to" (IG/FB/TT/WA Status), WhatsApp button toggle. |
| `/post/new/done` | Post 3 — live | Preview, where it was cross-posted, copy link. |
| `/biz/socials` | Connect your socials | Link IG, WhatsApp Business, Facebook, TikTok; import and cross-post toggles. |
| `/biz/security` | Business security settings | Protection meter, number, passkey, backup number, extra checks, devices, team. |
| `/biz/confirm` | Confirm it's you | Step-up check before risky changes; shows "change scheduled" with 24h hold. |
| `/explore` | (to design) | Search + map + categories. |
| `/me` | (to design) | Customer profile: saved, lists, passport, reviews. |
| `/admin` | (to design) | Approvals, reports, battles, featured news, rep performance. |
| `/rep` | (to design) | Rep mode for field reps: sign up and verify a business during an in-person visit (Section 10b). |

Bottom nav (all main screens): **Home · Reels · + (Post) · Play · Profile**. The + is yellow with a dark border.

---

## 6. Data model (Supabase)

```
profiles          id (auth user), display_name, phone, avatar_url, role ('customer'|'business'|'admin'), created_at
neighbourhoods    id, name, slug                       -- Lekki, VI, Ikoyi, Yaba, Surulere, Ikeja, Ajah, Festac...
user_neighbourhoods  user_id, neighbourhood_id

businesses        id, slug, name, category, neighbourhood_id, address, lat, lng, hours (jsonb),
                  price_level, whatsapp_number, verified (bool), cac_number, owner_id,
                  avg_reply_minutes, created_at
business_members  business_id, user_id, role ('owner'|'staff'), permissions (jsonb)
reps              user_id, name, area, active (bool)
rep_visits        id, rep_id, business_id, visited_at, lat, lng, outcome ('signed'|'follow_up'|'declined'),
                  notes, cac_photo_url, storefront_photo_url, owner_present (bool)
follows           user_id, business_id, created_at

posts             id, business_id, type ('update'|'deal'|'new_item'|'event'|'reel'), caption,
                  tags (text[]), neighbourhood_id, expires_at, source ('native'|'instagram'|'facebook'|'tiktok'),
                  external_id, created_at
post_media        id, post_id, url, kind ('image'|'video'), width, height, position
likes             user_id, post_id
comments          id, post_id, user_id, body, created_at
saves             user_id, post_id

reviews           id, business_id, user_id, rating (1-5), body, created_at
review_media      id, review_id, url
review_replies    review_id, business_id, body, created_at

battles           id, title, side_a_business_id, side_b_business_id, starts_at, ends_at, sponsor_business_id
battle_votes      battle_id, user_id, side ('a'|'b')   -- one vote per user per battle
giveaways         id, business_id, title, rules, ends_at
checkins          id, user_id, business_id, created_at  -- powers giveaways + passport
passport_stamps   user_id, neighbourhood_id, earned_at
streaks           user_id, current_days, last_active_date

social_accounts   id, business_id, platform, external_account_id, handle, access_token (encrypted),
                  import_enabled, crosspost_enabled
reports           id, reporter_id, target_type ('post'|'business'|'review'|'comment'), target_id, reason, status

-- security
devices           id, user_id, label, user_agent, last_seen_at, last_city
passkeys          id, user_id, credential_id, public_key, counter, created_at
pending_changes   id, business_id, kind ('whatsapp_number'|'payout'|'owner'|'delete'), new_value (encrypted),
                  requested_by, requested_at, effective_at, cancelled_at, cancel_token
security_events   id, user_id, business_id, kind, details (jsonb), created_at
```

**Row Level Security:** enable on every table. Customers can read public data and write only their own likes/saves/follows/reviews/votes. Business members can write only to their business's posts. Only owners can touch security settings, `pending_changes` and `social_accounts`. Admin role bypasses via a server-side service key, never in the browser.

---

## 7. Authentication (WhatsApp code, no passwords)

1. User enters phone (default `+234`, normalise to E.164).
2. `supabase.auth.signInWithOtp({ phone, options: { channel: 'whatsapp' } })`.
3. User enters 6-digit code → `supabase.auth.verifyOtp({ phone, token, type: 'sms' })`.
4. "Text me instead" → same call with SMS channel.
5. "Continue with Google" as a backup for people without WhatsApp on that phone.
6. Sessions persist; users only re-verify on new device/browser or after logout.

Setup notes:
- Configure Twilio Verify as the Supabase phone provider; WhatsApp works with Verify without a custom template.
- **Test early that the WhatsApp channel actually delivers on WhatsApp** (a past report showed it falling back to SMS).
- Each code costs money: rate-limit per phone and per IP (e.g. 5 codes/hour), add a resend timer (60s), and add bot protection on the phone form.
- Show: "No password needed" and links to Terms and Privacy.

---

## 8. Business account security

Customers: WhatsApp code only. Businesses get extra protection.

- **Passkey (WebAuthn):** optional at first, prompted after first business login. Used for step-up checks.
- **Backup number:** second verified number for recovery.
- **Step-up check** before any risky action: change WhatsApp number, change payout details, change/add owner, delete business. User must pass a passkey check **or** a code sent to the **current** number (never the new one).
- **24-hour hold** on number changes (and payout changes): write to `pending_changes` with `effective_at = now + 24h`; send a WhatsApp message to the old number with a Cancel link (`cancel_token`); pause payouts until applied; a scheduled job (Supabase cron / Edge Function) applies changes after 24h if not cancelled.
- **New login alerts** on WhatsApp and in-app, with "This wasn't me → lock account."
- **Devices list** with per-device logout and "Log out everywhere."
- **Staff accounts:** invite by WhatsApp number; staff can post and reply but cannot change settings, payouts or security.
- **Protection meter:** count of completed items (number verified, passkey, backup number, alerts on, staff not sharing login).
- Log every security action to `security_events`.

---

## 9. Social media integration

- **Connect accounts** on `/biz/socials`: Instagram, Facebook Page, TikTok, WhatsApp Business.
- **Import:** pull a business's new IG/FB/TikTok posts into its Lagos Local feed automatically (store `source` and `external_id`; dedupe).
- **Cross-post:** "Also post to" checkboxes when creating a post.
- **Share links:** every post and business has a clean public URL with Open Graph tags (title, image) so WhatsApp/IG link previews look good.

**Verify before promising features to businesses** (rules change; check each platform's current developer docs):
- Instagram/Facebook: business/creator accounts via Meta's Graph API; publishing and reading require app review.
- TikTok: posting/reading APIs require approval.
- **WhatsApp Status cannot be posted to automatically by other apps.** "Share to Status" = open the phone's share sheet / WhatsApp with the image and caption ready; the owner taps send.

Build order: share links and share sheet first (no approvals needed), then Instagram import, then cross-posting.

---

## 10. Entertainment features

- **Reels:** full-screen vertical swipe (CSS scroll-snap), preload next video only, muted autoplay on Wi-Fi only, tap to unmute. Directions + Order buttons on every reel.
- **Battle of the week:** two businesses, one vote per user; reveal percentages after voting; winner flagged for a Lagos Local News feature.
- **Giveaways:** enter by checking in at a participating business. Publish rules and pick winners fairly (random, logged).
- **Lagos Passport:** earn a neighbourhood stamp on first check-in there; 12 stamps unlock a badge.
- **Streaks:** +1 per day with any activity; show on Play header.
- **Daily quiz:** 3 photo questions; points add to streak.
- Check-ins must be near the business (compare device location to business lat/lng) to stop cheating.

---

## 10b. Rep mode (field sign-ups)

Lagos Local has a rep on the ground who visits businesses. Rep mode lets them onboard a business completely during one visit (target: under 10 minutes).

- Access: users with a row in `reps` see a "Rep mode" entry in their profile; route `/rep`.
- **New business on the spot:** name, category, neighbourhood, GPS location captured from the rep's phone, opening hours, price level.
- **Owner verification in the shop:** enter the owner's WhatsApp number → code sent → owner reads the code to the rep → owner becomes `business_members.role = 'owner'`. The rep never becomes an owner.
- **Verification checklist:** photo of CAC certificate/number, storefront photo, owner present (yes/no). Saved to `rep_visits`; admin approves → `businesses.verified = true`.
- **First post during the visit:** rep takes 3–5 photos and publishes the first post with the owner, so the profile is live before the rep leaves.
- **Owner tour:** a 4-step "how to post / how to reply" walkthrough shown on the owner's phone after their first login.
- **Visit log and follow-ups:** each visit recorded with outcome; businesses with no post in 14 days appear on the rep's follow-up list.
- **Admin view:** businesses signed per rep per week, active vs quiet businesses, pending verifications.
- Trust message on verified profiles: "Verified in person by Lagos Local."

---

## 11. Build phases

### Phase 0 — Foundation
- Next.js + Tailwind + Supabase project, design tokens, fonts.
- Full-screen setup (Section 4), manifest, icons, app shell with header + bottom nav.
- Seed data: 8 neighbourhoods, 10 sample businesses, sample posts.
- ✅ App shell fills the phone top to bottom on iPhone and Android.

### Phase 1 — Login + onboarding
- WhatsApp code login, SMS fallback, Google.
- Onboarding: pick neighbourhoods, follow businesses.
- ✅ New user can sign up with no password and land on a non-empty feed.

### Phase 2 — Feed + business profile
- Home feed (For you / Following / Near me / Deals), stories row, post cards, WhatsApp buttons (`https://wa.me/<number>?text=...`), likes, saves, comments.
- Business profile with tabs; public, server-rendered, SEO metadata.
- ✅ Customer can browse, follow, open a business, and start a WhatsApp chat.

### Phase 3 — Business posting
- Post flow (pick → details → live), image compression, deals with expiry.
- Business sign-up / claim listing + verification request (CAC number, admin approval).
- **Rep mode** (Section 10b): on-the-spot sign-up, owner verification by code, verification checklist, first post, visit log.
- ✅ A business can post from a phone in under 60 seconds.
- ✅ A rep can sign up, verify and publish a first post for a new business in one visit.

### Phase 4 — Security
- Devices, passkeys, step-up checks, 24h hold, alerts, staff roles, protection meter.
- ✅ Changing a WhatsApp number requires step-up, waits 24h, and can be cancelled from the old number.

### Phase 5 — Reels, Play, PWA polish
- Reels, battles, giveaways, check-ins, passport, streaks, quiz.
- "Add to home screen" prompt (show after a vote or a save; iOS shows manual instructions).
- Push notifications (iOS only after home-screen install).
- ✅ Play tab works end to end; installed app opens full screen.

### Phase 6 — Growth + money
- Social import/cross-post (Section 9).
- Business insights: views, WhatsApp taps, direction taps, follows.
- Paid boosts, battle sponsorship, featured news slots via a Nigerian payment provider.
- Explore with search + map, customer profile, notifications.

### Phase 7 — Admin + trust
- Admin dashboard: approve businesses, verification queue, reports queue, choose battles, feature news segments.
- Report buttons on posts, reviews, comments, businesses.
- Terms of use, Privacy Policy, giveaway rules; review compliance with Nigeria's data protection law (NDPA 2023) since you store phone numbers and locations.

### Phase 8 — Desktop + native app
- Widen layouts for tablet/desktop (feed centered, side rails).
- Wrap with Capacitor (fastest) or rebuild in Expo; add one-tap WhatsApp code autofill on Android.

---

## 12. Performance budget

- First load under 200 KB of JS on the home route.
- Images: WebP, max 1080px wide, lazy-loaded below the fold, blurred placeholder.
- Video: short clips, HLS or compressed MP4, poster image, no autoplay on cellular (`navigator.connection` where available).
- Feed pages of 10 posts with infinite scroll.
- Test on a mid-range Android on a throttled 3G profile.

---

## 13. Accessibility

- Real `<button>` and `<a>` elements; labels on every input; `aria-label` on icon-only buttons.
- Text contrast at least 4.5:1 (muted grey `#5C5A54` on white passes).
- Tap targets 44px minimum.
- Respect `prefers-reduced-motion` for reels/animations.

---

## 14. Prompts to paste into Claude Code

Start of each session:
> Read CLAUDE.md and the matching files in /design. We are on Phase [N]. Build only that phase, follow the design tokens and full-screen rules, and tick off the phase checklist when done.

Phase 0:
> Set up Next.js (App Router, TypeScript) with Tailwind and Supabase. Add the design tokens, fonts, manifest, icons and the full-screen app shell from Section 4. Create the bottom nav (Home, Reels, +, Play, Profile). Seed neighbourhoods and sample businesses.

Phase 1:
> Build WhatsApp-code login with Supabase phone auth (Twilio Verify, WhatsApp channel, SMS fallback) and the onboarding screen from Section 5. Add rate limits and a 60-second resend timer.

Later phases: name the phase and the section numbers, e.g.
> Build Phase 4 using Sections 6 and 8.
