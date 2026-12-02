# Start here — handing Lagos Local to Claude Code

## 1. Set up the folder
1. Unzip this package somewhere on your computer, e.g. `Documents/lagos-local`.
2. You should see:
   - `CLAUDE.md`: the build plan. Claude Code reads it automatically.
   - `design/`: the mockup screens plus a README explaining them.
   - `START_HERE.md`: this file.

## 2. Create your accounts first
Go through **CLAUDE.md → Section 0** and set up GitHub, Vercel, Supabase, Twilio (Verify with WhatsApp), Google sign-in, and a domain. Phase 0 only needs Supabase and GitHub; the rest can follow before Phase 1.

## 3. Open Claude Code in the folder
```
cd ~/Documents/lagos-local
claude
```

## 4. First prompt (copy and paste)
> Read CLAUDE.md and design/README.md, then look at design/Mobile.dc.html. We are on Phase 0. Set up Next.js (App Router, TypeScript) with Tailwind and Supabase inside this folder, keeping CLAUDE.md and design/ where they are. Add the design tokens, fonts, manifest, icons and the full-screen app shell from Section 4, with the header and bottom nav matching Mobile.dc.html. Seed 8 neighbourhoods and 10 sample businesses. Stop when the Phase 0 checklist is done and tell me how to test it on my phone.

## 5. Each phase after that
> Read CLAUDE.md. We are on Phase [N]. Use the matching files in design/. Build only this phase and tick off its checklist.

## Tips
- Test on your actual phone after every phase (Claude Code can give you a link via your local network or a Vercel preview).
- Commit to GitHub after each phase so you can roll back.
- If something in a screen doesn't match the mockup, say which file and what's different.
- Keep secrets in `.env.local` only. Never paste keys into chat or commit them.
