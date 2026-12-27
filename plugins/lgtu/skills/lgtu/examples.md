# LGTU · Example reviews

Seven reviews that show the tone and the bar: Ship after fixes, Ship it, two times Rethink first, a follow-up on a new version, Ship it, after one check, and Not enough evidence. Match the judgement and the voice, not the wording. Notice that the verdict and the titles tell the story on their own, that only the reviewers with something to say speak, that every fix is there once, that Next only offers what the reviewer can really do, and that good work gets a plain "Ship it".

---

## 1. Ship after fixes: an AI-built landing page

**Input:** a screenshot of the landing page for Pebble, a team-planning app, with "Is this ready to ship?". A purple-to-blue gradient, three badges (New, AI-powered, Beta), the headline "Unlock the future of seamless productivity", a light grey subline, three equal white buttons (Get started, Book a demo, Learn more), and three feature cards: "Drag tasks into days", "See who has room", "One question on Friday".

**Review:**

**LGTU review · Ship after fixes**

## People can't tell what Pebble does or which button to press.

Based on one desktop screenshot. Assuming visitors don't know Pebble yet.

### Why · Make the next step obvious
Three equal buttons compete, so a visitor hesitates. Make "Get started" the only filled button, turn "Book a demo" into a text link and remove "Learn more".

### Flow · Say what Pebble does
"Unlock the future of seamless productivity" could be any product. Change the headline to "See who has room and plan your team's week."

### Ship · Make the subline readable
Light grey on the gradient looks like about 2.5:1, an estimate. Measure it. Below 4.5:1, use a plain background and a darker text.

**Your call:** do the three badges help a visitor decide anything? If not, they can go.

**Keep:** the card titles. "See who has room" says what it does in the user's own words.

**Not verified:** the page on a phone.

**Next:** Paste this review to your agent, and ask it to do only this.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com

---

## 2. Ship it: an onboarding step

**Input:** a screenshot with "Run LGTU on the invite step." Tally, a time-tracking app for small teams. The last step of onboarding: "Step 2 of 2 · Tally", the heading "Invite your team", the line "Tally works best when everyone logs their hours. You can always do this later.", one field for email addresses ("Separate with commas"), "They join as Member · change", a "Skip for now" link and a filled "Send invites" button.

**Review:**

**LGTU review · Ship it**

## One field, one button and a clear way out: this step has one job and does it.

Based on one screenshot of the step.

**Keep:** "They join as Member · change". It takes the decision off their hands, and still shows it, because it's about who gets access.

**Not verified:** a typo in one of the addresses. Paste a list with a mistake in it. The message should name the wrong address and keep the rest.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com

---

## 3. Rethink first: a form generated from the data model

**Input:** "Is this ok?", asked in the project's own folder, where the agent can open the screen and change the code. ProjectHub, a project-management tool. The "New Project" screen a new user sees when they create their first project. Two columns of fields: project_name *, project_slug *, Workspace ID * (placeholder "ws_"), Owner (user_id), Visibility, Default task status, Timezone and Currency (all "-- select --"), Start date and End date ("YYYY-MM-DD"), Budget, Color (hex). Six toggles: notifications, webhooks, time tracking, Gantt view, archive on completion, allow guests. Buttons: Cancel, Reset and a green Submit.

**Review:**

**LGTU review · Rethink first**

## It's the database table, not a screen: eighteen decisions before someone can start.

Based on the empty form in the browser, and its code. Workspace and owner are already known there, and the browser gives the timezone.

### Why · Ask for the name, and who can see it
Only those two are theirs to decide now. Keep one field for the name, with the visibility in words below it: "Visible to your workspace · change". Everything else gets a default and moves to project settings.

### Flow · Stop asking what the system knows
Workspace ID, owner, slug and timezone make someone look up things you already have. Fill them in and don't show them here.

### Feel · Use their words
"project_name", "-- select --" and "Submit" are system words. Label the field "Name your project", make the button "Create project", and remove "Reset".

**Your call:** which of these settings do people really change in their first month? The rest may not need a place at all.

**Not verified:** what happens after Submit. I didn't create a project.

**Next:** Say "fix it" and I'll build this version, nothing else.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com

---

## 4. Rethink first: a dashboard that doesn't answer the question

**Input:** "Review this analytics page. The brief is attached." Letterly, a newsletter tool for solo creators. The brief says: "Creators open this right after sending. They want to know how that post did. Power users want every number, so it may be dense." "Analytics overview": eight equal number tiles (total subscribers 1,284; open rate 41.2%; click rate 6.8%; unsubscribes 12; bounce rate 0.9%; avg. read time 2m 14s; spam reports 1; net growth +38), then six charts: subscribers over time, opens by device, top countries, opens by hour, an empty "Click map" and "Engagement score (beta)".

**Review:**

**LGTU review · Rethink first**

## Creators come to see how their last post did, and the page doesn't say.

Based on one desktop screenshot and your brief. The brief wants it dense, so the number of blocks isn't the problem. The order is.

### Why · Lead with the last post
The page shows the account, not the post they just sent. Put that post on top, with its title, opens and clicks.

### Flow · Say if a number is good
Is 6.8% a lot? A creator can't tell. Show opens and clicks next to their own average: "Opened by [x]% of readers. Your average is 41.2%."

### Feel · Group the rest
Fourteen equal blocks make people search every time. Keep the numbers, in two groups under the post: "Your readers" and "Your posts". Hide the click map until it has data.

**Your call:** can you explain "Engagement score (beta)" in one sentence? If not, it isn't ready to be on the page.

**Not verified:** a new account with no posts yet.

**Next:** Paste this review to your agent, and ask it to do only this.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com

---

## 5. Follow-up on a new version

**Input:** after review 1, a new screenshot of the Pebble page: plain light background, headline "See who has room and plan your team's week", one filled "Get started" button with "or book a demo" as a link, no badges, the three cards. The subline is still light grey.

**Review:**

**LGTU review · Ship after fixes**

## One thing is left: the subline still looks too light to read.

The headline now says what Pebble does, and there's one obvious next step.

### Ship · Make the subline readable
Light grey on white looks like about 3:1, an estimate. Give it your body-text colour, and ship it.

---

## 6. Ship it, after one check: the question a screenshot can't answer

**Input:** one screenshot of the payment step of Parcelo, an app for sending packages, with "Can this go live? I don't know what people see when their card is refused." A summary ("1 package to Ghent, €8.40"), three card fields with labels, a filled "Pay €8.40" button and a "Back" link.

**Review:**

**LGTU review · Ship it, after one check**

## Nothing here has to change, but try a refused card before real people pay.

Based on one screenshot of the step, filled in.

**Check first:** pay with a refused test card. The message should say whether anything was charged. If it does, ship it.

**Keep:** "Pay €8.40" on the button. It says exactly what happens and what it costs.

**Not verified:** paying with only a keyboard. Go from the first field to the button with Tab. You should always see where you are.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com

---

## 7. Not enough evidence: the deciding step is missing

**Input:** one screenshot with "Can this go live?". Stowly, a backup app. The heading "Restore your files", the line "Choose a backup", a list of three ("Monday 14 December, 1,204 files", and two older ones), and a filled "Continue" button.

**Review:**

**LGTU review · Not enough evidence**

## This step is clear, but the one that puts files back isn't here, so I can't tell you it's safe.

Based on one screenshot of the first step.

**Show me first:** the screen after "Continue", and what people see when a restore stops halfway. They decide whether someone could lose today's files without knowing it.

**Keep:** the day and the number of files with each backup. That's how people recognise the right one.

---
LGTU 0.7 by studio zazeno · zazeno.com/lgtu

Did this review get something wrong? Tell us: hi@zazeno.com
