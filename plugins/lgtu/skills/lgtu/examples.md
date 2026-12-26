# LGTU · Example reviews

Six reviews that show the tone and the bar: Ship after fixes, Ship it, two times Rethink first, a follow-up on a new version, and a screenshot that can't answer the question. Match the judgement and the voice, not the wording. Notice how short they are, how the first sentence gives the answer, how each point names the thing and what it costs the user, and that good work gets a plain "Ship it".

---

## 1. Ship after fixes: an AI-built landing page

**Input:** a screenshot of the landing page for Pebble, a team-planning app, with "Is this ready to ship?". A purple-to-blue gradient, three badges (New, AI-powered, Beta), the headline "Unlock the future of seamless productivity", a light grey subline, three equal white buttons (Get started, Book a demo, Learn more), and three feature cards at different heights and corner radii.

### Verdict: Ship after fixes
Don't ship this yet: a visitor can't tell what Pebble does or which button to press. The cards explain it well, but the page hides them behind a headline that could be anyone's.

Observed: one screenshot, desktop width. Inferred: visitors arrive without knowing Pebble. Unverified: the page on a phone.

### My read
The landing page for Pebble, a planning app for teams. A visitor should understand what Pebble does in a few seconds and start. Tell me if I'm off.

### Fix before you ship
1. **Three buttons, all shouting.** A visitor can't tell which one is the next step, so they hesitate. Fix: one filled button, "Get started". "Book a demo" becomes a quiet link. "Learn more" goes. (2. One job)
2. **The headline promises everything and says nothing.** After reading it, you still don't know what Pebble does. Fix: say the job in the visitor's words: "Plan your team's week in five minutes." (4. Start where they are)
3. **Light text on a busy gradient.** The grey subline looks like about 2.5:1 (estimate). Many people can't read it comfortably. Fix: a plain background and body text at 4.5:1 or more. (9. Built for real life)

### Ask yourself
- Do "New", "AI-powered" and "Beta" help a visitor decide anything? If not, they go. (3. Cut first)

### Prompt for your agent
On the landing page: make "Get started" the only filled button, turn "Book a demo" into a text link and remove "Learn more". Change the headline to "Plan your team's week in five minutes." Remove the three badges. Replace the gradient with a plain light background and keep all body text at 4.5:1 contrast or more. Left-align the hero on the same grid as the cards, and give the three cards one corner radius and equal height in one row.

### Keep
The card copy: "Drag tasks into days", "See who has room", "One question on Friday". Each says what the feature does in the user's words, in four words or fewer.

---
LGTU by studio zazeno · zazeno.com/lgtu

---

## 2. Ship it: an onboarding step

**Input:** a screenshot with "Run LGTU on the invite step." Tally, a time-tracking app for small teams. The last step of onboarding: "Step 2 of 2 · Tally", the heading "Invite your team", the line "Tally works best when everyone logs their hours. You can always do this later.", one field for email addresses ("Separate with commas"), "They join as Member · change", a "Skip for now" link and a filled "Send invites" button.

### Verdict: Ship it
This step is ready, going by the screenshot: it has one job and does it. One field, one button, a clear way out, and the role is decided for you.

Observed: one screenshot of the step. Inferred: it comes right after signing up. Unverified: the error; paste a list with a typo in it, and the message should say which address is wrong and keep the rest.

### My read
The last onboarding step for Tally. A new account owner should invite their team, or move on without feeling stuck. Tell me if I'm off.

### Ask yourself
- Do you know how many teams invite someone in week one? That's the number this step exists for. (10. Know if it worked)

### Keep
"Tally works best when everyone logs their hours. You can always do this later." One sentence gives the reason to invite and removes the pressure to do it now. And "They join as Member · change" makes the decision for them while leaving a door open.

---
LGTU by studio zazeno · zazeno.com/lgtu

---

## 3. Rethink first: a form generated from the data model

**Input:** "Is this ok?" ProjectHub, a project-management tool. The "New Project" screen a new user sees when they create their first project. Two columns of fields: project_name *, project_slug *, Workspace ID * (placeholder "ws_"), Owner (user_id), Visibility, Default task status, Timezone and Currency (all "-- select --"), Start date and End date ("YYYY-MM-DD"), Budget, Color (hex). Six toggles: notifications, webhooks, time tracking, Gantt view, archive on completion, allow guests. Buttons: Cancel, Reset and a green Submit.

### Verdict: Rethink first
Don't ship this: it's the database table, not a screen. Someone who wants to start a project now has to make eighteen decisions first, several of them about things the system already knows.

Observed: the empty form. Inferred: the system knows the workspace, the owner and the timezone. Unverified: what happens after Submit.

### My read
The first thing a new ProjectHub user does: create a project so they can start adding tasks. Tell me if I'm off.

### Fix before you ship
1. **Eighteen decisions before any value.** Every field and toggle is a reason to leave, and most have an obvious answer. Fix: ask for one thing, the project name. Everything else gets a default and lives in project settings, for later. (6. Decide for them)
2. **The system asks for what it knows.** Workspace ID, owner, slug and timezone are all known or can be derived. Asking for them tells the user this wasn't built for them. Fix: fill them in automatically and don't show them. (4. Start where they are)
3. **System words.** "project_name", "user_id", "-- select --", "Submit", "Reset". Fix: one label, "Name your project", and one button that says what happens: "Create project". (7. Speak human)

### Ask yourself
- Which of these settings do people actually change in their first month? Only those earn a place in settings; the rest can go. (3. Cut first)

### Prompt for your agent
Replace the New Project form with a single field labelled "Name your project" and a primary button "Create project", plus a "Cancel" link. Generate the slug from the name; set workspace and owner from the current user; set timezone from the browser; default visibility to the workspace setting, task status to "To do", currency to the workspace currency. Remove dates, budget, colour and all toggles from this step and move them to project settings. Remove the Reset button. After creating, open the new project with its empty state ready for the first task.

---
LGTU by studio zazeno · zazeno.com/lgtu

---

## 4. Rethink first: a dashboard that doesn't answer the question

**Input:** "Review this analytics page." Letterly, a newsletter tool for solo creators. They usually open this right after sending. "Analytics overview": eight equal number tiles (total subscribers 1,284; open rate 41.2%; click rate 6.8%; unsubscribes 12; bounce rate 0.9%; avg. read time 2m 14s; spam reports 1; net growth +38), then six charts: subscribers over time, opens by device, top countries, opens by hour, an empty "Click map" and "Engagement score (beta)". Dark theme, no labels on the axes.

### Verdict: Rethink first
Don't ship this: everything is here except the answer. There's no sign of the post they just sent, and fourteen equal blocks leave them to work out what matters themselves.

Observed: the page with one account's numbers. Inferred: creators open it right after sending. Unverified: a new account with no data.

### My read
Where a solo creator lands after sending a post. Their question is "how did that one do?", and maybe "am I growing?". Tell me if I'm off.

### Fix before you ship
1. **It doesn't answer the question they came with.** The page shows the account, not the post. Fix: lead with the latest post: its opens and clicks, compared with their own average, in one sentence ("Opened by 48% of readers, above your usual 41%"). (2. One job)
2. **Fourteen blocks, all the same weight.** Squint and nothing stands out, so nothing is read. Fix: one answer at the top, growth below it, and the rest behind "More stats". Cut the empty click map and the beta score until they work. (3. Cut first)
3. **Numbers without a "so what".** Is 6.8% good? Is +38 a lot? A creator can't tell. Fix: show each key number against their own past, with a plain word: up, down, as usual. (5. Show the next step)

### Ask yourself
- Is "spam reports: 1" something a creator should act on? If so, it's a warning, not a tile. If not, it goes. (6. Decide for them)

### Prompt for your agent
Restructure the analytics page. Top: a card for the most recent post with its title, send date, open rate and click rate, each compared with the creator's average over the last ten posts, and one plain sentence summarising it. Below: a subscribers-over-time chart with net growth for the last 30 days. Move bounce rate, read time, devices, countries and opens by hour behind a "More stats" disclosure. Remove the click map and the engagement score. Show spam reports only as a warning banner when they're above zero, with what to do. Label chart axes.

---
LGTU by studio zazeno · zazeno.com/lgtu

---

## 5. Follow-up on a new version

**Input:** after review 1, a new screenshot of the Pebble page: plain light background, left-aligned hero, headline "Plan your team's week in five minutes", one filled "Get started" button with "or book a demo" as a link, no badges, three cards in a row. The subline is still light grey.

**Review:**

**Ship after fixes:** don't ship this yet, one thing is left: the subline is still too light to read. The page now says what Pebble does in one line, and there's one obvious next step. The badges are gone and everything sits on one edge, so it finally looks like a product of its own instead of a template.

The fix: the subline is light grey on white, around 3:1 (estimate). Give it your body-text colour, and ship it.

---

## 6. Ship after fixes: the question a screenshot can't answer

**Input:** one screenshot of the payment step of Parcelo, an app for sending packages, with "Can this go live? Does it work with a keyboard, and are the errors OK?". A summary ("1 package to Ghent, €8.40"), three card fields with labels, a filled "Pay €8.40" button and a "Back" link.

### Verdict: Ship after fixes
Don't ship this yet: I can't see the keyboard or the errors in a screenshot, and on a payment step a mistake costs people money. What I can see is good and needs no changes.

Observed: one screenshot of the step, filled in. Unverified: the errors, the keyboard and what comes after paying.

### My read
The last step before someone pays to send a package. They want to know what they pay, pay once, and be sure it worked. Tell me if I'm off.

### Fix before you ship
1. **The errors are unknown.** Someone whose card is refused has to know whether they paid. Fix: pay with a refused test card and with an empty field. The message should say that nothing was charged and what to do next, and keep what they typed. (9. Built for real life)
2. **The keyboard is unknown.** Someone who can't use a mouse could get stuck right before paying. Fix: put the mouse away and go from the first field to "Pay €8.40" with Tab. You should always see where you are, and Enter should pay once. (9. Built for real life)

### Prompt for your agent
On the payment step: run it with a refused test card, an empty field and a lost connection, and take a screenshot of each. Every message says whether anything was charged and what to do next, sits by its field and keeps what was typed. Then go through the step with only the keyboard: a visible focus on every field, link and button, in reading order, and no second payment when Enter is pressed twice. Fix what fails and show me the screenshots.

### Keep
"Pay €8.40" on the button. It says exactly what happens and what it costs.

---
LGTU by studio zazeno · zazeno.com/lgtu
