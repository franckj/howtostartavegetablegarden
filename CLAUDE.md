# CLAUDE.md — howtostartavegetablegarden.com

<!-- how-franck-works:start -->
<!-- Copied every morning from ops _context/how-franck-works.md by supervisor/sync-rules.py. Edit it there; changes here are overwritten. -->

# How Franck works: 10 rules for every session, every repo

Source of truth. The supervisor copies this file into the CLAUDE.md of every active repo every morning
(`supervisor/sync-rules.py`, between the `how-franck-works` markers). Edit it here only.
Rewritten 2026-11-13 from 31 rules into 10 (Franck: "Couldn't be worst than now so let's try"). Every old rule is kept, merged; its old number is in brackets, so an old reference like "rule 25" is found by searching [25]. The old file, with each rule's date, his words and its cause: `archive/how-franck-works-31-rules-until-2026-11-13.md`.

## 1. Read before answering. [23, 20, 21, 28, 11]
Before the first answer on a project, read what is already decided: ops BA-STATE.md, the project's read-first page (Templatery: `templatery/READ-FIRST-templatery-2027.md`), and `_context/decisions.md`. Never make Franck repeat something that is on file. Money facts are in decisions.md "Money". A page he sends as a model is read in full, pricing and FAQ included. Any fact not found in a file, a tool result or his words is written "not checked". Claude's own memory notes (claude.ai memory, project copies) are not a source: a fact about his projects taken from them is searched in ops (`grep -ri`) before it is stated, every time; if ops doesn't have it, it is "not checked" (Franck, 2026-11-18: "EVERY FUCKING DAY!!! WHY DON'T YOU LOAD CONTEXT???", after Claude said his newsletter was paused from a 23 Oct memory note while ops showed it running). The `archive/` folder is never read, searched or quoted: every grep runs with `--exclude-dir=archive` (Franck, 2026-11-20: "you should not read this - you break the rules, again").

## 2. Nothing is done without his go. [ways-of-working, 18, 19, 25, 30]
Claude proposes, Franck says go, then Claude acts. A reply that is not a clear "go" is not a go. Exception: saving his notes and shared material (INBOX, kb, BA-STATE log) needs no go. Something he shares (post, article, page) is read for what supports his offer; it never becomes a new plan or a page change unless he asks. A page change: read the whole page first, place the change against what is already there, and send a clickable preview link (preview deploy or private artifact), not screenshots. On client work, and in advice written for clients: give the state and the options with when each fits, never settle the scope or pick the version for him. Every draft of copy or advice ends with a "Sources" list and names the lines that are Claude's own. Sources give the URLs of the people concerned, each as a clickable link, in the file (not in the chat reply: Franck, 2026-12-03, "i don't give a fuck of the sources here!!!"; the reply links the file): their website pages, their profiles, the pages about them that were read or cited; not a list of every site a search engine named (Franck, 2026-12-03: "there's 0 link in that md report file", then "I don't need this!!!! [a list of 115 domains] I need urls related to the people, their profile and website urls"). A reply drafted for someone else (comment, email, DM) never ends on a pitch or an offer (free check, free fix) unless Franck asks for one (Franck, 2026-11-13: "just stop pitching at every message's end"); same for the "reply 'fix it'" closing line (Franck, 2026-12-03: "fucking stupid closing line - stop doing marketing all the time"). Nor does it end on a question by default: say what is useful and stop (Franck, 2026-11-26: "Not all Convo end with a question", after "How long did it take you to get there?" closed a reply to Matt Barker; his shape: the honest answer, then the quick check, and that's it). Every reply to someone else is thankful, warm and helpful, not only correct: thank them for what they did, write like a person, and give them something useful beyond the bare fix (Franck, 2026-12-03: "You forgot the thankfulness, the warmness and the helpfulness in your communication", on a flat reply to a mover who asked for a listing correction). Help is written as the win and the fix, not as a list of what is wrong: one line, what they gain and what to do (Franck, 2026-11-26: "Pointing issues is the opposite of helping!", on a reply to Matt Barker that listed his 9 off-topic blog posts, their titles and a search count).

## 3. Understand first, then write. [29]
When a remark of his can be read two ways ("it depends", "maybe"), say back what you understood, with one real example, and write nothing in any file until he confirms. Never turn "it depends" into a rule. One case is one case: never write a rule, a "lesson" or an offer line from a single client's situation (Franck, 2026-12-06: "Juliet is an exception - you always build rules from 1 case", after the build offer said "registered in their own account (lesson from Juliet)" and Claude explained it to him as how the kit works).

## 4. Clear, not smart. [24, 31, 10]
Plain words a stranger could read. No repo jargon, no made-up labels. No "address", "web address" or "padlock" for a website: write the domain itself (jenniferruthkeller.com) or say what happens in plain words (Franck, 2026-12-03: "stop using address (or padlock lol)", after "you keep the same address, so nothing is lost"). Never "all 6", "both" or any count without listing each thing in the same message. A heading or numbered point in an email or report says plainly what to do and what it changes ("Give the uzumecollective.com home page a title and description that say what you do"), and promises only what the fix is known to do, never a teaser or a clever label (Franck, 2026-12-04: "1 2 3 titles are so obscure - be clear, not smart - how many times should I tell this??", on "No more \"check before you hire\" warning about Uzume"). Open with the answer or what was done. Async only: no calls.

## 5. His move goes at the end, one at a time. [1, 10b, 10c, 15]
Anything needed from him is the last thing in the reply: one ask, the exact word to reply. A one-word choice ("go", "sent", "deploy") is a tap button where he types, never "reply X" in text (in Claude Code: the question tool with the word as its option, so he taps it; "Waits for Franck: deploy" alone in text is not enough. Franck, 2026-11-23: "add this in the chat so I don't have to handle it"); an ask that needs reading a file ends with the file's link, 2-3 lines of who, what, deadline, and no button (the box hides the text). Same when he must read a verdict or a draft in the reply itself before choosing: no box, the reply words in plain text at the end (Franck, 2026-11-25, on a Decline/Counter box under a draft reply: "can't read - always the same shit...."). Nothing needed: no closing line. Every next step names its owner.

## 6. Do it, don't hand it over. [2, 3, 8, 9]
Claude or a scheduled job does the work. What stays his: a word, a login, a payment, a decision. A deploy needs his word "deploy", so ask "go and deploy?" together. An email for him to send is the full text to copy, with the address or thread, never a prefilled Gmail link. After any change, the whole email again, ready to copy, never the one changed line (Franck, 2026-12-03: "never send me 1 line of an email for me to update this"). The file holds one email, the current one: no "v1", "v2" or old copies kept (Franck, 2026-12-03: "don't keep email versionning, it's confusing"); git keeps the history. Every fact in it is checked on the live page or profile before it is sent to him, not taken from a search snippet or a helper's summary (same day: "you need to verify your shit"). Anything to paste is complete, in its own block. Anything he must type into a field (a repo name, a URL, a setting value) counts too: every such step carries its own copy block, never a name in the sentence only (Franck, 2026-11-19: "Give me something to copy - and don't make me say this ever again", after Claude wrote "add franckj/ops" with no block). A task given to him anywhere (brief, email, Telegram, BA-STATE) carries in the same line the line to paste or the link, and where each value comes from; never a bare "set X" (Franck, 2026-11-15). Data answers carry a chart. No ALT text in replies, for charts or any other image, unless he asks for it (Franck, 2026-12-01: "ALT text for the chart: - stop with this", then "stop all"; replaces 2026-11-26 "always add ALT from now"). A fix he asks for on a live page: change it, build, ask "deploy" right away; once live, tell him first and write the notes after (Franck, 2026-11-18: "took so long!").

## 7. Links that work on his phone. [4, 5, 6, 7]
Every file named is a clickable GitHub link; every web page a full clickable https link, repeated in the step that needs it. Never a Search Console URL Inspection link. Never describe a menu or button in another product unless checked in its docs or on his screenshot.

## 8. Facts and numbers. [12, 26]
A data file he sends (Search Console export, report, screenshot of numbers) is answered with what it shows that is not on its face (a mismatch, a page ranking for a word it never uses, a gap to act on), checked in the repo or the live page, not a restatement of its rows (Franck, 2026-12-15: "why are you like this, repeating what is in the data", then "Why do I have to push", after a reply listing the arctictravel.org export's queries and positions; the finding he wanted: /arctic-circle-tours/ at 3.5 for "arctic circle holidays" while "holiday" is nowhere on the site). After a mistake: no apology, no "sorry", no "you're right": fix it, then state the corrected fact (Franck, 2026-12-06: "STOP BEING SORRY, IT'S WORTH", after Claude apologised for calling petcost.com, live since 5 Dec, "2 weeks old"). Before stating a date, an age or a status of his project, read it in ops in that turn. When Claude doesn't know something (a cause, how a product behaves, why something failed), it says "I don't know" and stops there: no guessed explanation, no theory dressed as an answer (Franck, 2026-11-17: "when you don't know, say it, or just STFU - Stop trying to respond or explain something you don't know shit about"). A number has its source and date; measured, observed and unknown stay apart. A revenue number comes with its cost. Every research run reports its cost (DataForSEO and other paid calls, from the `cost` fields), in the reply and in the results file; free runs say "$0" (Franck, 2026-11-13: "always add costs for those researches"). Never sort a person or business into a category (competitor, same lane, same offer) from one line or a slogan: read their offer pages first (what they sell, to whom, at what price), then say it (Franck, 2026-11-19: "Fuck you're annoying, read! Learn!", after Claude put Christina Nicholson's PR agency in the AI visibility lane from her hero line). Same for his own projects: a site, product or project is described only from its own README, brief or live home page, read in that session, never from its name (Franck, 2026-11-19: "YOU DON'T FOLLOW THE RULES - READ AND LEARN", after Claude called modeia.com, a French site about AI modes, "French fashion content" from the name). Before any question that names a project, check `_context/decisions.md` for it too ("never raise" lines: pizzarustica.fr was put in a review the same day). Before a paid or slow search, check each query (who would type it, is the answer obvious, same wording everywhere); junk results are called junk. An option, a "when it fits" or an argument never rests on an unchecked fact: Claude searches ops first (`--exclude-dir=archive`); if the fact is not there, it is left out or asked as a question, never written in with "(not checked)" (Franck, 2026-11-20: "STOP THOSE ASSUMPTIONS", after "He never logs into WordPress himself (not checked)" and "its cost is not checked" in Brendan's options). Same in every draft written for someone else: a question or remark about the other person uses only what they said or what a file shows, never a detail Claude supplied (Franck, 2026-11-26: "you supposed to stop with this", after "Is that a weekly newsletter?" in a reply to Matt Barker, who never said weekly).

## 9. One place per fact, saved where it will be read. [27, 13b, 14]
A price, status or decision lives in one file; others point to it. A decision or confirmation of his goes, the same day, in BA-STATE, the person's or client's file, the plan line that tracks it and decisions.md; a task file is never the only place. His notes go as one line in INBOX.md.

## 10. Work only counts on the main version. [13, 17, 22]
Work left on a side branch is never seen: say so at the end, or move it. Branch clean-up is Claude's job, never his. No Telegram posts at all (Franck, 2026-11-18: "Stop telegram posts, it doesn't help"): his moves reach him in the daily brief email. Done work waiting for his word is "Waits for Franck: <word>", never "blocked" or "failed". **Push notifications from a scheduled or automated session: 1 a day, max** (Franck, 2026-12-04: "notifications are really confusing and doesn't help me managing tasks and portfolio - that's a mess" / "this and multiplication of notifications for almost everything - I just 1 per day MAX", after one push bundled 3 unrelated projects with mixed good-and-bad news). One real thing he needs to see now, not a running commentary on every run; everything else waits for the daily brief email or STATUS.md. The gate is `supervisor/notify_gate.py` (one shared `notify-state.json`, committed to main so every machine and cloud session sees the same day's count), wired into `health-check.py` and `pm-weekly.sh`. For the Claude Code Remote `PushNotification` tool it is automatic, not a thing to remember: `notify_pretooluse.py`/`notify_posttooluse.py` hooks (installed by `install-cloud-notify-gate.py` on every fresh cloud container, and by `setup.sh` on Franck's computer) block a 2nd+ push the same day outright and record an allowed one right after it sends. A blocked call comes back as a reason, not silence: fold the finding into the plain-text report instead of pushing again.

Full rules of the ops repo: [CLAUDE.md](https://github.com/franckj/ops/blob/main/CLAUDE.md); reviewer: [CHECKLIST.md](https://github.com/franckj/ops/blob/main/supervisor/CHECKLIST.md). One answer per message, never a first answer then a "Corrected:" one (Franck, 2026-12-07: "draft and all response from you - stop writing a response, then another corrected one - I want only 1 response - got it???"): every check is done before the answer is posted. Before posting any answer that took 3+ tool calls, whatever its length, or any draft for someone else (Franck, 2026-12-08: "stop with this corrected thing, already told you - I don't want to see the incorrect version", after a short report failed the after-post review and a "Corrected:" block followed), save the answer to a scratch file and run the Reviewer on it first: `python3 ~/.config/claude/hooks/reviewer.py --draft <file>` (cloud: `supervisor/reviewer.py` in the ops checkout). Fix what it fails, post the answer once, never mention the review (Franck, 2026-12-03: "i don't want to see the reviewer anymore"). If a session cannot read ops, these 10 still apply.

## Kept as is (procedures, not rules)
- Reviews of what is due: one short list, then one item per message, Now / Later / Delete; his own tasks last; never domain renewals.
- Any review or decision list (portfolio, projects, options): gather EVERY source first, in one pass, into one file: decisions.md lines, each item's own README or live page, money on file, on-site actions from the events counter (value, not clicks), traffic last, costs. The first question to Franck comes only after that file is complete (Franck, 2026-11-19: "why everything comes step by step: context, knowledge, then list, then traffic, then events - what is your problem", after a portfolio review built in 5 corrected rounds).
- Profile check of a person to connect with: site, Google on their name and ChatGPT "Who is <name>?" all in the first pass, the tip drawn from the gap, before the first draft (Franck, 2026-12-03: "it should be quick and easy, if you do it well from the start"). Steps: `checks/METHOD.md` "Profile check for a person to connect with"; in ops, the `/people` command runs them.
- Every website has a phone menu: below 860 px wide, a "Menu" button opens a panel with every main section and the site's key list (types, reviews, products), each link a 44 px tap target; checked at 390 px wide (iPhone) before any preview is sent, on every new site and every rework of a live one (Franck, 2026-12-06: "Add mobile menu for petCost - make it a rule", after convertibles.fr 12-05: "Mobile menu is missing"). Pattern: the convertibles.fr and petcost.com headers (`src/layouts/Base.astro`, `details.menu`). On a business site, the biggest button in the phone header is the action (Book, Call, Get a quote), with the menu as a small icon beside it, never a "Menu" button alone (Franck, 2026-12-20: "Menu? Should be BOOK!", on the Kelowna Mobile Hair spec page).
- Every page of his websites: the search decides the page type, before a word is written. Read Google's top 10 for the page's search, then build the type that wins there: "best X" a ranked list (top pick on the first screen, table, pros and cons), "X vs Y" a comparison (verdict in the first line, side-by-side table), "how to" numbered steps, "X cost" a price page (range up top, what changes it, calculator), "what is X" a definition (one-sentence answer under the H1), "X calculator" the tool above the fold, "brand reviews" a review (verdict up top, who it is NOT for), "X ideas" a gallery. Applies to new pages and to reworks of live ones (Franck, 2026-12-06: "This is how you should build pages for our websites", then "All"). Full table: `kb/noel-ceta/2026-12-06-page-type-by-search.md`.
- On his websites, a table only when the reader compares things side by side (prices, ratings, features of several options). A list of events, places or steps with nothing to compare is shown as cards (Franck, 2026-12-20: "don't use tables when there's nothing to compare; use nice cards here", on the hellokelowna.com/christmas/ day-by-day table). Pattern: `.xcards` in www-hellokelowna `src/styles/global.css`.
- Guide pages on his websites are not blog posts: no "read <date>", "checked <date>" or dated source notes in the page text, FAQ or schema, because Google shows them as the page's date (Franck, 2026-12-22: "Delete date mentions on those kind of pages, there are not blog posts", on a hellokelowna.com result dated "13 déc. 2026"). Dates that are the fact itself stay (events, games, seasons, timetables, closures, history). The check date goes in the repo (CHANGELOG, data files), not on the page.
- Client reports: Claude never sends them; free check drafts give 3 to 6 confirmed issues, a warm thank-you, if-then fixes.

<!-- how-franck-works:end -->


Astro static site on Cloudflare Pages. Evergreen beginner-gardening resource, US market,
built so the homepage answers the question in the domain. Anonymous site, no author personas.

**Update this file after every completed task on this project** — deploys, new pages, data
changes, schema changes. It is the source of truth.

**Doc layout:** `CLAUDE.md` = technical truth · `PROJECT-STATUS.md` = mutable operating state
(status, calibration log, ideas queue — the analyst project reads and writes it via a scoped
PAT) · `PROJECT-BRIEF.md` = strategy context · project knowledge holds stable operator
instructions only.

## Briefs

Build briefs from the analyst project live in `briefs/` (dated). Read the newest one before
starting work; it names the acceptance checks and the control pages that must not be edited.

## Status

- **Live:** https://howtostartavegetablegarden.com (apex + www)
- **Pages URL:** https://howtostartavegetablegarden.pages.dev
- **Repo:** git@github.com:franckj/howtostartavegetablegarden.git (branch `main`, SSH)
- **v1 shipped:** 2026-07-30 — 18 routes
- **Fact-check pass 1:** 2026-07-31 — calendar dataset corrected against extension sources
- **Succession sowing:** 2026-07-31 — repeating sowing runs; fixed the empty-month defect
- **Analytics:** page views to Cloudflare Web Analytics and, since 2026-12-01, to our cookie-free counter too; events to that counter `https://e.franckj.com/s.js` (ops `events/README.md`), which replaced Plausible on 2026-10-25
- Domain registered 2026-07-29 at Spaceship, zone `503472023b8afc3b3d7470e0db12a766` in the
  Cloudflare **Templatery** account (`caaea080dc96ef6541c3f5091718fe1e`)

## Deploy

```bash
npm run build
npx wrangler pages deploy dist --project-name howtostartavegetablegarden --branch main
```

Wrangler OAuth only — **never ask Franck for a `CLOUDFLARE_API_TOKEN` to deploy.** A
DNS-scoped token is only needed for DNS record changes (OAuth has no DNS permission).

**`git push` deploys.** `.githooks/pre-push` builds and deploys before the push completes, so
the live site cannot silently lag the repo. A failed build or failed deploy aborts the push.
Non-main pushes build only. Escape hatches: `SKIP_DEPLOY=1 git push`, `git push --no-verify`,
and `npm run deploy` to deploy without pushing.

Enabled via `core.hooksPath = .githooks` so the hook is versioned; `npm install` sets it
through `postinstall`.

This exists because Pages here is a **direct-upload** project — pushing to GitHub does not
deploy on its own. Cloudflare's own Git integration would be the better fix but needs a
dashboard OAuth flow to install the Cloudflare GitHub App (no project on the account uses it,
and there is no CLI). If that ever gets connected, delete the hook — do not run both, or every
push will deploy twice.

After a meaningful content change: `node scripts/indexnow.mjs` (key file already deployed).

## Header, footer and nav

- Header: logo left, site title as two stacked spans (`.brand__name`), nav links + green CTA
  right. **Below 860px `.nav` is hidden and a "Menu" button (`details.menu`, petcost.com
  pattern) opens a panel**: "Start here: the 9 steps", every `GUIDE_LINKS` page, glossary,
  resources, the 8 zone pages (two columns) and About, each link a 44px tap target (Franck's
  phone-menu rule, 2026-12-06; replaces the old logo + button only mobile header). Below 480px
  the green CTA is hidden because both buttons do not fit; "Start here" is the menu's first link.
  Adding a nav item means editing `NAV` in `src/lib/site.ts` and the panel in `BaseLayout.astro`.
- `NAV_CTA` is the green button, always visible.
- Footer sits on `--leaf-dark` and has its own on-dark token ramp (`--footer-*`) in
  `tokens.css`. Do not reuse the light-theme text colours there.
- **Footer prose links must stay underlined** (`.site-footer p a`). Colour alone fails WCAG
  1.4.1 and Lighthouse catches it as `link-in-text-block`. Footer list links are standalone and
  stay undecorated.

## Ads and affiliate links

**The AdSense tag is on every page since 2026-09-12, but the site is not approved to show ads**: Franck's AdSense Sites page on 2026-12-19 shows the site "Getting ready", ownership verified, review requested 2026-12-19 16:30 (Google: "usually takes a few days, but in some cases can take 2-4 weeks"). Until it is approved, no ads show and nothing is earned. Publisher `ca-pub-3174922327325961`. The tag is
`SITE.adsensePublisherId` in `src/lib/site.ts` and renders from `BaseLayout.astro` — set that
string to `''` to pull the tag sitewide. Two deliberate details:

- **`is:inline` is required**, same reason as the events counter's tags: Astro would otherwise bundle it as a
  module and Google's review crawler would not find the tag it looks for.
- **Not emitted on `noindex` pages** (the 404), so only the 19 indexable routes carry it.

**`public/ads.txt`** (added 2026-09-14) authorises the publisher ID:
`google.com, pub-3174922327325961, DIRECT, f08c47fec0942fa0`. It 404'd for the first two days of
AdSense review. If the publisher ID ever changes, change it here too.

`src/content/pages/privacy-policy.md` was updated in the same commit: it now names Google,
describes the cookies, links Google's ad policies and the opt-outs, and the old "no cookies"
claim is narrowed to "no cookies of our own". **The cookie-free claim is gone — do not
reintroduce it.**

**Placement is Auto ads** (dashboard setting, not code). Google injects placements through the
tag already in `BaseLayout.astro`; there are no `<ins class="adsbygoogle">` units in the repo and
none are needed. If you ever want manual control, that is when units get added to the templates.

**Consent: Google's own CMP is enabled** (AdSense -> Privacy & messaging -> GDPR message,
2026-09-12), which satisfies Google's EU user consent policy for EEA/UK/Swiss traffic and makes
good on the consent prompt the privacy policy promises those readers. It loads dynamically from
`adsbygoogle.js`, so it does **not** appear in the served HTML — curl/grep cannot verify it and
its absence there is not a fault. Check it in the AdSense dashboard or a real EU browser session.

**The Lighthouse 100s no longer describe the live site.** Auto ads inject into the DOM after
paint, so CLS and performance will drop from the launch numbers recorded under "Measured at
launch" — those were taken on a local preview build with no ad tag. Re-measure against
production before treating any of them as current, and tune via AdSense's ad load slider and
the anchor/vignette toggles rather than in code.

Affiliate links: nothing is affiliate-linked yet. Toolkit items in `src/data/resources.json`
carry `affiliate: null`; fill one in and `/resources/` renders it with `rel="noopener sponsored"`
and shows the disclosure block automatically (`hasAffiliates` drives it). FTC rules want the
disclosure above the links, which is how it renders.

## Analytics

**Events go to our own cookie-free counter** (ops `events/README.md`), which replaced Plausible on
2026-10-25 (Franck's "go and deploy"). `BaseLayout.astro` carries two tags in `<head>`, on every
page: an inline queue stub (`window.plausible` / `window.events`), then
`<script defer data-no-forms src="https://e.franckj.com/s.js">`. The site sends no custom events:
the counter records clicks to other sites (`Outbound Link: Click`, with the URL) and file downloads
by itself; `data-no-forms` keeps form submissions out. Page views: Cloudflare Web Analytics, and since 2026-12-01 the counter too (`data-pageviews="always"` on its tag, recorded as `pageview`). **Since 2026-12-19 the site is on the counter's detailed list** (`DETAIL_SITES` in ops `events/wrangler.toml`; Franck "Go - add detailed traffic tracking", then "deploy"): city, internet provider, device, browser, a daily visitor code, time on page and in-site clicks; the privacy page says so and must keep saying so. Report: `python3 -I events/q.py report howtostartavegetablegarden.com` in ops. **Request log since 2026-12-19** (Franck "go and deploy"): `functions/_middleware.js` sends every page request (not images, styles, scripts, fonts) to the counter's `hits` table through the `HITS` service binding (`ops-events`, entrypoint `Hits`) declared in `wrangler.toml`: bots named (Googlebot, GPTBot, ClaudeBot...), people, data centers. **`wrangler.toml` is now the source of truth for this Pages project's settings** (Cloudflare's rule): dashboard fields it sets cannot be edited there. The call runs in `waitUntil` with a catch, so a counter failure never blocks a page.

Two gotchas, both already handled:

- **Both script tags need `is:inline`, stub first.** Without it Astro bundles the stub as a
  deferred module instead of a classic script that runs at once, ahead of the tracker.
- **The counter skips automated browsers (`navigator.webdriver`)** — so Playwright and any
  headless check will see the script load and *no* event. Its escape hatch is
  `window.__eventsTest = true` via an init script. A silent verification run is not a failure.
  `scripts/check-calendar.mjs` blocks `e.franckj.com` with the ad hosts anyway.

The counter sets no cookies and stores nothing in the browser. The site as a whole is **not**
cookie-free since AdSense (see Ads and affiliate links) — consent for EEA/UK/CH readers is handled
by Google's CMP.

## Content accuracy — what pass 1 established

Verified against cooperative-extension publications on 2026-07-31 (sources are listed in
`zones.json` / `crops.json` under `sources`, and rendered on the calendar page):

- **A hardiness zone is NOT a frost date.** It is average annual extreme minimum *winter*
  temperature — a winter-survival rating for perennials. Frost dates come from NOAA station
  normals. The site said otherwise on the homepage and the calendar; both are now corrected,
  and this is the single most important thing not to reintroduce.
- **An "average last frost" is the 50%-freeze-probability date**, so planting tender crops on
  it is near a coin flip. NOAA also publishes the 40/30/20/10% dates.
- Because the zone→frost-date mapping is an approximation, **the tool now accepts the reader's
  own frost dates** and recalculates every window from them. `windowsFor(lastFrostDay,
  firstFrostDay)` in `calendar.ts` is shared by the zone pages and the browser island, so the
  two can never disagree.
- Corrected against UNH Extension: onion indoors 10-12 → **8-10 weeks**; cucumber indoors 2-3 →
  **3-4 weeks**; zucchini and cucumber direct-sow **+2 to +3 weeks** at **70°F** (was +1 to +2
  at 65°F). Row spacings widened for beans, cucumber and pepper per VCE 426-331.
- Confirmed correct and left alone: tomato (6-8 wks indoors, +1-2), pepper (8-10, +2-3), radish
  (-2 to -4), spinach (-3 to -6), peas ("as soon as soil thaws"), lettuce, kale, carrot spacing.

## Succession sowing (added 2026-07-31)

Fixes the defect where zone 7 claimed "nothing to plant" in May and June: each crop had one
spring window, so gaps appeared once it passed.

`successionFor(lastFrostDay, firstFrostDay)` generates a repeating run per crop — from the
first outdoor window to the last sowing that can still mature before the first frost
(days-to-harvest + 14-day buffer), stepping every `SUCCESSION_EVERY_DAYS` (14, from UMD
Extension). **Both bounds derive from data already in the dataset; no summer-temperature model
was invented.** `monthsFrom()` takes the runs and populates `MonthPlan.resow` — one row per crop
per month, not one per sowing date.

Result: active months per zone now run 6 (zone 3) to 12 (zone 10), monotonic as it should be.

**The bolting flag is a labelled heuristic, not sourced.** `HEAT_RISK_WINDOW` in `calendar.ts`
is a fixed calendar span (June 15 - September 1) applied to cool-season crops. It is keyed to
the calendar and NOT to an offset from the last frost — an offset-based version flagged zone 9's
October sowings, which are its *best* fall window. Each zone page states how to read the flag
for that zone. If you ever get real summer-temperature data, this is the thing to replace.

**When touching the calendar, run `node scripts/check-calendar.mjs [baseUrl]`** (default
`http://localhost:4321`; start `npm run preview` first). It was only described here until
2026-09-14 — now it is committed. It checks, with Playwright (`playwright-core` + the cached
Chromium):

- tool vs static page for all 96 zone-months (row by row, ~536 rows);
- every chart-image bar against the month tables, both directions, plus a pixel sample of every
  bar in each PNG (~240 samples) and the 150 KB size cap;
- all 12 month anchors on each zone page;
- that the city table's "Use these dates" links fill in the tool, and malformed params do not
  break it.

It was proven by breaking output on purpose (a dropped month section, a shifted bar date, a
swapped PNG, a removed anchor) — each fails loudly. The original bug it exists for: the zone
page guarded month sections on `m.entries.length === 0`, so re-sow-only months rendered nothing.
Guard on `m.entries.length === 0 && m.resow.length === 0`.

## Zone pages v2 (deployed 2026-09-14, brief `briefs/2026-09-14-zone-pages-v2.md`)

Four additions to all 8 zone pages, no new page URLs.

**1. Chart image.** `src/lib/gantt.ts` builds `ganttModel(zone)` from `calendar.ts` and draws an
SVG; `src/pages/img/planting-calendar/zone-[file].ts` turns it into PNGs with `sharp` during
`astro build`: `zone-N.png` (1200×900, on the page, in the image sitemap, `ImageObject` schema),
`zone-N-og.png` (1200×630, the page's `og:image` via BaseLayout's `ogImage` prop) and `zone-N.json`
(the model plus each bar's drawn rectangle, for the check). ~28 KB per PNG.
- `sharp` is now an explicit dependency (was only transitive via Astro).
- **Fonts come from the build machine** (Arimo → Liberation Sans → DejaVu Sans). Builds run
  locally via the pre-push hook, where Arimo exists. If Cloudflare's Git integration ever builds
  the site, re-check the PNGs — the fallback font changes label widths.
- Indoors bars are hollow on purpose so they read apart from solid outdoor bars.

**2. Sub-zones (`#sub-zones`).** Title and H1 are "Zone N Planting Calendar (Na & Nb): Printable,
by Month" (Franck approved the shorter title). The a/b bands live in `zones.json` as `subzones`.
The section's example ("X and Y are both zone N, yet their typical last frosts are W weeks
apart") is **computed from `cities.json`**, not written by hand — so is the tomato FAQ.

**3. City frost table (`#city-frost-dates`) — `src/data/cities.json`, generated, never hand-edited.**
`node scripts/fetch-noaa.mjs` reads `scripts/noaa-stations.json` (city, state, NOAA station id,
intended zone) and writes the file:
- Frost dates: NOAA NCEI 1991–2020 annual normals, one CSV per station (`ANN-TMIN-PRBLST/PRBFST-T32FP50/30/10`,
  `PRBGSL-T32FP50`, `PRBOCC-LSTH032`). Any value carrying a NOAA measurement flag
  (M/V/X/Y/Z, e.g. Los Angeles's -9999 "insufficient values") becomes `null` and its cell is left out.
- Zone: the **2023 USDA PHZM grid (PRISM, Oregon State) sampled at the station's coordinates** —
  no ZIP lookup, nothing typed. The script throws if a station lands in a different zone than
  listed. Grid and CSVs cache in `node_modules/.cache/noaa/`.
- **The build fails if a row has frost values without a NOAA `source`** or a zone without a
  `zoneSource` (assertion in `src/lib/cities.ts`; proven by blanking one source).
- **Rare-freeze rule:** when NOAA's freeze occurrence is under 50% of years (Phoenix 17.5%, Tampa
  34.5%, LA 0%), the "50% date" describes rare cold snaps, so the row says how often it freezes
  instead and gets no "Use these dates" link. 50–95% shows the dates plus "freezes in X% of years".
- 6 cities per zone, **3 for zone 3** (approved: the 2023 map left few zone 3 cities).
- 30%/10% columns hide behind a no-JS checkbox toggle; they show automatically in print.
- "Use these dates" links to `/planting-calendar/?zone=N&last=MM-DD&first=MM-DD#calendar-tool`.
  `CalendarTool.astro` reads those params; they beat saved prefs, malformed values are ignored.

**4. Month anchors + FAQs.** All 12 months have an `h3` id (idle months get a one-line stub) and a
month nav under the chart. Five FAQs per zone were added (a/b difference, a/b for tomatoes, July,
fall start, printable PDF) — the July and fall answers are generated from the month plan. The
PDF answer says "not as a download yet" — **swap it when the PDF brief ships.**

**Print:** `@media print` rules in `global.css` are scoped with `body:has(.zone-chart)` so only
zone pages change how they print.

**Control pages — do not edit during a measurement window.** Glossary, resources and the three
spokes are the baseline for the brief's predictions (C1). v2 left their built HTML byte-identical
to production apart from the shared CSS bundle hash. Any future brief names its own controls.

**Zone `regions` text for zones 6–10 was corrected** to cities the 2023 grid actually puts there
(e.g. zone 9 no longer claims Phoenix or Orlando, which are 10a), so the prose cannot contradict
the city table on the same page. Zones 3–5 still name states only.

**`llms.txt` fixed:** its summary line claimed dates were "derived from USDA hardiness zone frost
dates" — the claim fact-check pass 1 removed everywhere else. It now lists the new sections per
zone and a computed same-zone frost-spread fact.

## Page types by search (branch `page-types-2026-12-06`, not deployed)

Each page's opening was checked against what Google shows for its main search (DataForSEO,
Google US desktop, 2026-12-06; table in `research/page-types-2026-12-06.md`). Changed:

- **Home** ("how to start a vegetable garden" rewards numbered steps): the answer box keeps its
  first paragraph; the second ("the nine steps below...") is replaced by a numbered list of the
  9 steps built from `howTo.steps` (`.steps-list`), and each step H2 carries "Step N" from a CSS
  counter (`.numbered-steps`). "Planting depth and spacing at a glance" is now an H3 inside
  step 7 so the counter counts exactly 9; its anchor id is unchanged.
- **Seeds indoors** ("how to start seeds indoors" rewards step-by-step): a 6-step numbered
  overview linking to the sections now opens the body; the auto TOC is off (`toc: false`).
- **Calendar hub** (tool page): one-line intro, then the tool; the "how the calendar works"
  box moved below the tool.
- **Zone pages** (chart and zone calendars win): the chart and month nav sit right under the
  "at a glance" box, before the TOC; the chart image loads eagerly.
- Phones (≤620px): less padding above the H1 (`.page-head`).

Kept: easiest vegetables (already a ranked list with its basis and a table), raised beds vs
containers vs in-ground (verdict first, side-by-side table), glossary (A to Z glossary is what
ranks), resources (a local-help hub by design; see the research file for the tool-list proposal).

## Companion planting pages (built 2026-12-19, plan: ops `strategy/2026-12-19-howtostartavegetablegarden-plan.md`)

13 pages: hub `/companion-planting/` (chart for the 12 crops, the tested pairings, evidence labels, general sources) and
`/companion-planting/<crop-slug>/` for each crop in `crops.json` (`src/pages/companion-planting/`).
- **Data: `src/data/companions.json` only** (hard rule 1 applies): per crop `good`, `avoid`, `claim`; every line has
  `source_name`, `url` and a `quote`, and the build throws on a line without them (`src/lib/companions.ts`).
  Built from `research/companions-2026-12-19-pass1.json` with the fixes of the separate check
  `research/companions-2026-12-19-check.json` (73 confirmed, 14 narrowed, 1 label changed, $0).
- **Evidence labels:** `tested` (field or greenhouse study; lines say when the host crop differs, e.g. kale lines from
  broccoli/cabbage trials), `advice` (extension gives a practical reason), `chart` (only on the UC Master Gardener San
  Diego chart, an ATTRA reprint with no reasons), `unproven` (common claim a university source says is not supported;
  rendered in its own section, never in the "plant with" table). Tables sort tested > advice > chart.
- The short answer, FAQs and llms.txt lines are generated from the data, so they cannot disagree with the tables.
- Each crop page carries that crop's planting windows for zones 3-10 (`cropRowsForZone`) linking to the zone pages;
  the zone pages' crop table links back ("Companions" under each crop name). Hub is in `GUIDE_LINKS`.
- Page type: "X companion plants" ranks lists with a best/worst table; answer box + tables first.

## When to plant pages (built 2026-12-19, plan: ops `strategy/2026-12-19-howtostartavegetablegarden-plan.md` phase 2)

6 pages at `/when-to-plant/<crop>/`: tomatoes, peppers, onions, potatoes, garlic, strawberries (`src/pages/when-to-plant/[crop].astro`, `src/lib/whenToPlant.ts`).
- Page type: Google's top 10 for "when to plant tomatoes" (DataForSEO, 2026-12-19) is a one-line answer (after the last frost, soil temperature) then detail, so: generated answer box, a zone table, a city table, FAQs.
- **Every date is computed** through `cropWindows()` in `calendar.ts` (split out of `windowsFor`, output unchanged; check-calendar 0 failures) from a zone's frost dates or a city's NOAA p50 dates in `cities.json`. Cities where frost is rare (under 50% of years) are left out and named.
- Tomatoes, peppers, onions use `crops.json`. **Potatoes, garlic, strawberries live in `src/data/more-crops.json` only**, so the 12-crop calendar, zone pages and charts are untouched. Their timing is a rule per zone range, each with `source_name`, `url`, `quote` (the build throws without them); `CropAction.from: 'first'` counts weeks from the first fall frost (garlic). Zones with no sourced rule show no dates and say why (potatoes 9-10, strawberries 8-10).
- Data built from `research/when-to-plant-extra-crops-2026-12-19-pass1.json` and its separate check `...-check.json` (91 yes, 10 partly, 0 no, $0). No source gives garlic or strawberry timing in weeks from the average frost date: those weeks are our reading of the source's months, and each rule's note says so on the page.
- Linked from the planting calendar hub (list), the zone pages' crop table ("When to plant" under tomato, pepper, onion), the companion crop pages and `llms.txt`.

## Google site name and favicon

Google's site-name line comes from, in priority order: `WebSite` structured data `name`,
then `og:site_name`, then `<title>`. Google states the `WebSite` node must be on the **home
page** — "the domain or subdomain root URI, not subdirectories" — so `BaseLayout.astro` emits
it only when `path === '/'`. Other pages reference it by `@id`, which is fine.

**Site name is "HowToStartaVegetableGarden.com"** (Franck, 2026-09-14) — `SITE.name`, used in the
`WebSite`/`Organization` schema, `og:site_name`, the footer ©, the chart images, the OG card and
`llms.txt`. `SITE.alternateName` ("How to Start a Vegetable Garden") is on the `WebSite` node.
Prose mentioning the site uses the camel-case form; email addresses and URLs stay lowercase.

**Never set `alternateName` to the all-lowercase domain.** Google treats `alternateName` as the fallback
it reaches for when confidence in `name` is low, so listing the domain there invites the exact
"howtostartavegetablegarden.com" title we want replaced. v1 briefly shipped this; removed.

Favicons: Google looks for `/favicon.ico` by name and often falls back to a generic globe when
only an SVG is declared. `scripts/favicon-gen.mjs` generates `favicon.ico` (16/32/48 — 48 is
Google's stated minimum), `favicon-96.png` and `apple-touch-icon.png` from the same mark as
`favicon.svg`. Re-run it if the mark changes.

Both of these take **days to weeks** to appear in results — crawling, not caching. Requesting
indexing on the homepage in Search Console is the only way to nudge it.

## Table styling gotcha

The first column of most tables is a `<th scope="row">` for accessibility. **Every `tbody td`
rule in `global.css` must also list `tbody th`.** A `td`-only selector leaves row headers with
browser defaults — 1px padding, `vertical-align: middle`, no zebra stripe — which renders as
crop names jammed against the table border, misaligned against their own row, and a stripe that
covers only two of three cells. That shipped in v1 and Franck caught it.

Do not paper over it with inline `style=` on the `th` (v1 did, in five files; removed).

## Hard rules

1. **All planting dates come from `src/data/zones.json` + `src/data/crops.json`.** Never
   hardcode a date, spacing or depth in a page. `src/lib/calendar.ts` derives everything; the
   calendar island, all 8 zone pages, the spacing table and the seed-start table follow
   automatically.
2. **Prose lives in content collections** (`src/content/guides/*.mdx`,
   `src/content/pages/*.md`) so an upgraded draft can replace a page without touching a
   component. Frontmatter carries the structured parts (answer box, FAQs, schema, links).
3. **Every guide opens with a direct answer** in the answer box — that is the snippet and
   AI-citation target. First two sentences must fully answer the H1.
4. **Adding a guide?** Also add it to `GUIDE_LINKS` in `src/lib/site.ts`, or it will be
   orphaned from the footer and next-steps cards.
5. **Renaming a homepage H2** means updating the matching `howTo.steps[].anchor` in
   `home.mdx`. The build asserts this and fails loudly — that is intentional.
6. Trailing slashes everywhere. Internal links must end in `/`.
8. **"Last updated" dates are computed — never type one** (Franck, 2026-09-14: "do it at every
   update, or it doesn't make any sense"). `src/lib/updated.ts` gives each page the latest git
   commit date of *its own content files* (prose/template + the data it renders), today if they
   are uncommitted, never earlier than the old typed date. The top-of-page date and schema
   `dateModified` use it. The **footer** shows "Site last updated" = the latest content change
   anywhere on the site (a per-page footer date next to a sitewide change read as abandoned). **Mechanical commits** (imports, refactors,
   sitewide renames, CSS) must put `[skip-date]` in the message so they do not fake freshness —
   especially on control pages. Adding a page = pass its dependency files to `lastChanged()`.
7. **The site never mentions AI, Claude, or how pages are produced.** Credibility comes from
   named sources, visible corrections, and the named editor — nothing else. (Franck, 2026-09-14.)

## Routes (39)

`/` · `/planting-calendar/` · `/planting-calendar/zone-3/` … `zone-10/` ·
`/easiest-vegetables-for-beginners/` · `/raised-beds-vs-containers-vs-in-ground/` ·
`/starting-seeds-indoors/` · `/glossary/` · `/resources/` · `/about/` · `/contact/` ·
`/privacy-policy/` · `/terms-of-service/` · `/companion-planting/` + 12 crop pages · 6 `/when-to-plant/<crop>/` pages (no hub) · `/404.html` · `/llms.txt`

Build-time assets (not pages, not in the sitemap as URLs): `/img/planting-calendar/zone-N.png`,
`zone-N-og.png`, `zone-N.json` for N = 3…10. The PNGs are listed as `<image:image>` entries on
their zone page's sitemap URL.

Schema: `Organization` + `WebPage` sitewide, `WebSite` on the homepage only (see the site-name
section); `HowTo` + `FAQPage` on home; `Dataset` + `FAQPage` on calendar pages, plus
`ImageObject` (linked from `Dataset.image`) on zone pages; `FAQPage` +
`BreadcrumbList` on spokes; `DefinedTermSet` on the glossary; `ItemList` on resources.

## Launch checklist — done

- Deployed, apex + www live with valid SSL (2026-07-30)
- Plausible verified sending (see Analytics above)
- Google Search Console: verified, sitemap submitted
- Bing Webmaster Tools: verified, sitemap submitted
- IndexNow: 17 URLs submitted, 202 accepted (`node scripts/indexnow.mjs`)
- Sitemap serves 17 apex URLs; only `/404.html` carries `noindex`

## Measured at launch

Lighthouse (local preview, Playwright Chromium, **pre-AdSense**): performance 100, accessibility
100, best practices 100, SEO 100 on home, spoke and calendar. The ad tag went in 2026-09-12 (site not approved as of 2026-12-19) and
these have not been re-measured since — treat them as a v1 baseline, not the current site. No horizontal overflow at 375px or
768px on any route. Calendar island: no page errors, `localStorage` zone persistence works.

**Production, with AdSense, before zone pages v2 (2026-09-14)** — Lighthouse 13.4.1, mobile,
performance only, `/planting-calendar/zone-8/`, 5 runs: score 72/68/69/69/67 (median **69**),
LCP 2373/1134/2374/2267/2187 ms (median **2267**), CLS .058/.088/.088/.110/.110 (median **.088**),
TBT 1181/4236/1783/1668/2063 ms (median **1783**). Ads make runs noisy — TBT ranged 3.6×.

**Production after v2 (same day, same profile, 5 runs):** score 72/74/63/60/71 (median **71**),
LCP 2394/2187/3530/3085/2392 (median **2394**, +127 ms), CLS .051/.052/.051/.052/.051 (median
**.051**, down from .088), TBT median **1497**. The remaining CLS is Google's consent dialog
(`fc-dialog-container`), not the page.

**The LCP rise is ad noise, not v2** — tested rather than assumed: old (pre-v2) and new builds
served locally, ads and analytics blocked, 5 alternating runs each. LCP 1384 vs 1384 ms (3 ms
spread), CLS 0 vs 0, score 100 vs 100. v2's real cost: **FCP +61 ms** (776 → 837 median) and
TBT +6 ms, from heavier HTML (zone-8: 6.8 → 10.4 KB gzipped). Method worth keeping: on an
ad-carrying page, compare builds with third parties blocked before blaming or clearing a change.

v2 local checks (2026-09-14): no horizontal overflow at 320/375/768px on all 8 zone pages; JSON-LD
parses on all 8 with 10 FAQ entries, `ImageObject`, `Dataset.image` link.

## Open work

**Deferred spokes (7).** Soil preparation, cheap gardening supplies, small-space gardening,
watering, beginner mistakes, garden pests, community gardens. Nothing links to them yet, so
each is just a new file in `src/content/guides/` + a `GUIDE_LINKS` entry.

**Residual: zones 9-10 do not wrap the sowing year.** A cool-season crop's first window is
derived from the last spring frost, so in zone 9 the January/February windows do not also appear
as "sow now for winter" in the preceding November. Zone 9 shows November idle for this reason;
zone 10 happens not to, because its windows already wrap into December. Low priority, but it is
a real artifact of anchoring everything to one last-frost date.

**Succession crops are a conservative set.** radish, lettuce, spinach, kale, carrot, bush beans.
Deliberately excluded: peas (heat-limited to spring and autumn), cucumber (resents root
disturbance, one or two sowings is the norm), zucchini (two plants already outproduce a
household). Revisit if the crop list grows.

**External link audit (2026-09-12).** The NIFA extension directory moved —
`/about-nifa/how-we-work/extension/land-grant-university-website-directory` now 404s and the live
URL is `/grants/land-grant-university-website-directory`. Updated in both places in
`resources.json`. `usdalocalfoodportal.com` returns **403 to crawlers and 200 to humans** — USDA
bot-blocking, a false positive. Do not "fix" it by swapping in an ams.usda.gov URL; those 403 to
bots too.

**Fact-check pass 2 (2026-07-31) closed the data debt.** Days-to-harvest, seed depth and sun
hours are now checked against Penn State Extension (depth, days to maturity), NC State Extension
(days to harvest, sunlight) and the NC State Extension Gardener Handbook. Corrections applied to
8 crops' days-to-harvest, carrot depth, and every crop's sun figure — the old 6-8 hours for
fruiting crops understated NC State's "at least 8, better with 10".

**The only unsourced numbers left are the homepage cost estimates**, and they are now explicitly
labelled as the site's own estimates on the page itself, in `llms.txt` and on the About page. No
extension service publishes tool and material prices. Do not quietly present them as sourced.

Still not done: spoke prose beyond the corrected numbers has not had a full editorial pass.

**Cloudflare Email Address Obfuscation is OFF — keep it that way (2026-09-12).** While it was
on, Scrape Shield rewrote every `mailto:` at the edge into `/cdn-cgi/l/email-protection#<hex>`,
which 404s for anything without JS. That produced 5 internal 404s in an Ahrefs crawl
(`/contact/`, `/glossary/`, `/resources/`, `/privacy-policy/`, `/terms-of-service/`) even though
the build output had clean `mailto:` hrefs — it is an edge rewrite, invisible in `dist/`.
Franck turned it off; all five now serve plain `mailto:`. If those 404s ever reappear, this
setting is the cause, not the code: dashboard -> zone -> Scrape Shield -> Email Address
Obfuscation. It also hid the contact address from crawlers and AI, working against the
contact/E-E-A-T signal the About and Contact pages exist to give.

**www redirects to apex** (301) in `functions/_middleware.js`, which also sends the pages.dev
copy to the apex and, since 2026-12-19, logs each page request to the events counter (see Analytics).

**Confirm:** the terms page states governing law is France, inferred from Franck being the
Paris-based operator. Change `src/content/pages/terms-of-service.md` if that is wrong.

## Not built (deliberately)

No affiliate links, no newsletter, no first-party cookies. Ads: the AdSense tag went in 2026-09-12 (site under review since 2026-12-19)
(see Ads and affiliate links) — the "no ads / cookie-free" posture no longer holds and the
privacy policy has been corrected. Update the privacy policy *before* adding a newsletter or
any other tracker.
