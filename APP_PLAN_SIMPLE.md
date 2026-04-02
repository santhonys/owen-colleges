# Owen College Tracker: Simple Plan

This is the revised plan after red-teaming the original app concept.

The new direction is:

- simpler product
- no database
- no heavy decision engine at launch
- optimized for actual family use, especially around visits

The goal is to ship something useful fast, use it on real schools, and only add complexity after it earns the right to exist.

## The Core Bet

The app should help with the real job:

- keep the school list organized
- capture what people actually felt
- make it easy to remember why a school is still alive
- support clearer conversations after visits

The app should **not** try to simulate a perfect decision process.

If Owen uses this naturally after visits and while browsing schools, it is a success.
If it becomes a beautiful system nobody updates, it failed.

## Product Definition

This should feel like a warm, lightweight college clubhouse.

Not:

- a counselor portal
- a mini-SaaS app
- a family CRM
- a quantified-self engine for college decisions

Working shape:

1. `Board`
2. `School Page`
3. `Quick Visit Debrief`
4. `Compare` later if needed

That is enough for v1.

## What We Are Explicitly Cutting

Not in v1:

- database
- Supabase
- auth system with per-user accounts
- pairwise tradeoff engine
- derived weight calculations
- disagreement meter
- separate roadmap tab
- complex import pipeline
- multi-table relational schema

Those may become reasonable later. Right now they are more likely to create drag than value.

## What Stays

These ideas are worth keeping:

- the board as the main home screen
- school cards with tags and notes
- a school detail page
- `why still on list?`
- archived schools with a reason
- parent notes and Owen notes
- good visit capture
- a gentle compare view later

## Product Principles

1. Use first, optimize later  
If a feature will take longer to build than to learn whether it matters, do not build it first.

2. Capture feelings while they are fresh  
The best data in a college search is often the immediate human reaction.

3. Keep maintenance tiny  
If updating the app feels like homework, it will rot.

4. Keep the system legible  
A family should be able to understand how the app works in one minute.

5. File-based source of truth  
Store the data in repo files so the system stays portable and easy to inspect.

## The Actual User Problem

The primary problem is not "we need better optimization."

The primary problem is:

- there are a lot of schools
- visits blur together
- everybody remembers different things
- it is easy to keep schools alive by inertia
- Owen's preferences will become clearer through experience, not theory

So the app should mostly help the family:

- remember
- react
- narrow

## v1 Scope

### 1. Board

This is the home page.

Purpose:

- show every school at a glance
- make list management visual
- keep the search disciplined

Recommended columns:

- Dream / Reach
- Strong Fit
- In the Mix
- Need to Research
- Tour Soon
- Not a Fit

Notes:

- `Applying` is not needed yet unless the tool is still active deep into senior year
- `Not a Fit` should be an archive column with history, not a delete state

Each card should show:

- school name
- school type
- location
- a few vibe tags
- visit status
- Owen gut score
- parent gut score
- one-line `why still on list?`

Nice-to-have card interactions:

- drag and drop
- quick tags like `too intense`, `beautiful campus`, `great engineering`, `felt flat`, `surprisingly good`, `good people`

### 2. School Page

Every school gets a simple page.

Sections:

- Overview
- Quick facts
- Why it is on the list
- Owen notes
- Parent notes
- Visit notes
- Pros
- Concerns
- Next step

This page should feel easy to skim on a phone.

### 3. Quick Visit Debrief

This is the most important workflow after the board.

The app needs a very simple mobile-friendly page for immediate post-visit capture.

The debrief should answer:

- What surprised you?
- Could you see yourself here?
- Did the students seem happy?
- What was the best moment?
- What gave you pause?
- What is the one reason this school stays alive?

It should also capture quick scores:

- Owen gut score
- parent gut score
- campus feel
- academic impression
- student vibe

The main design goal is speed, not completeness.

If this takes more than 3 to 5 minutes in the car ride home, it is too long.

### 4. Archive / Not a Fit

This is more important than a ranking engine.

When a school is removed, store:

- removed date
- removed reason
- who initiated it

This prevents circular debates later.

## What We Are Doing Instead of a Decision Engine

We are not starting with forced rankings, weighted formulas, or pairwise preference prompts.

Instead, we are using three simpler mechanisms:

1. `Why still on list?`
2. `Quick gut scores`
3. `Compare two schools` only when the family actually wants to compare two schools

That is a much better fit for this stage of the process.

If, after several visits, the family genuinely feels stuck between tradeoffs, then we can add a light priorities feature later.

## Roadmap: Reduced Scope

The old Roadmap tab is too much product for now.

Instead, keep a very small academic context section somewhere in the app or school-independent sidebar:

- current year classes
- next year wishlist
- summer ideas
- test milestones

This should be context, not a co-equal planning product.

If it starts to matter a lot later, it can become its own page.

## Data Model: File-Based, Minimal

No database.

Use flat files in the repo as the source of truth.

Recommended structure:

```text
app-data/
  schools.json
  profile.json
  debrief-template.json
schools/
  *.md
visits/
  *.md
```

### `app-data/schools.json`

One file for the structured card-level data.

Suggested shape:

```json
[
  {
    "slug": "mit",
    "name": "MIT",
    "boardStatus": "dream-reach",
    "type": "technical",
    "location": "Cambridge, MA",
    "tags": ["nerdy", "collaborative", "engineering"],
    "visitStatus": "visited",
    "owenGut": 9,
    "parentGut": 8,
    "whyStillOnList": "Best-in-class engineering and Owen lit up on the visit.",
    "removedReason": "",
    "removedAt": "",
    "nextStep": "Keep in active reach group"
  }
]
```

That covers almost everything the board needs.

### `schools/*.md`

Keep the richer narrative pages as markdown.

These already exist and should continue to hold:

- first impressions
- Owen notes
- parent notes
- pros and cons
- links

### `visits/*.md`

Keep visit debriefs as markdown too.

This is already a good pattern in the repo and does not need to be reinvented.

## Import Strategy

No "pipeline."

Just do one pass to convert the current repo into the simplified app data.

Use Claude to:

- generate `app-data/schools.json` from the existing YAML and list files
- keep existing `schools/*.md`
- keep existing `visits/*.md`

That is enough.

This is a one-time setup task, not a system that needs architecture.

## Tech Recommendation

### Stack

- Next.js
- TypeScript
- Tailwind CSS
- JSON + Markdown files in the repo
- Vercel for hosting

Why this stack still makes sense:

- easy to vibe-code
- easy to deploy
- great for a small custom UI
- works well with local files
- keeps the app lightweight

### Persistence model

For v1, the app reads from repo files.

Write/update workflow can be simple:

- quickest path: edit files directly in the repo with Claude or manual edits
- optional path later: add lightweight file-writing helpers if the app proves valuable

This is intentionally honest. Shared editing inside the deployed app is not worth solving first.

### Privacy

No user-account system.

If the site should not be public, use a simple shared-password gate at the app layer or hosting layer rather than building full auth.

That is good enough for a 3-person family tool.

## UX Recommendation

Visual direction:

- warm
- calm
- card-based
- lightly playful
- not juvenile
- not enterprise

Design references in spirit:

- personal operating system
- scrapbook plus kanban
- cozy decision workspace

Avoid:

- giant tables
- too many charts
- consultant energy
- dark-mode cyber dashboard vibes

## True MVP

This should be shippable in a weekend.

### Must-have

1. Home board with school cards
2. School detail page
3. Read structured data from JSON
4. Read notes from markdown
5. Quick visit debrief page or template
6. `Why still on list?` shown everywhere relevant
7. Archive view for dropped schools

### Nice-to-have

1. drag and drop
2. quick reaction tags
3. compare two schools
4. simple search and filters

### Not necessary for first ship

1. editing everything inside the app
2. rankings
3. charts
4. roadmap page
5. scoring formulas

## Build Sequence

### Phase 1: Weekend usable version

Build:

- board
- school detail pages
- JSON file for structured school card data
- markdown rendering for school and visit notes
- archive column

Use it immediately on real schools.

### Phase 2: Visit workflow polish

Build:

- mobile-friendly quick debrief page
- better note prompts
- reaction tags
- best moment / worst moment summary blocks

### Phase 3: Only if the family actually wants more

Possible additions:

- compare mode
- lightweight priorities page
- tiny academic context page
- more polished filtering and snapshots

Nothing enters this phase unless the first two phases get real use.

## Success Criteria

After 3 to 5 real school visits, the app should make these questions easier to answer:

- Which schools are still actually alive?
- Why is each one still alive?
- What did Owen really think right after each visit?
- Which schools are fading?
- What are the top 5 to 10 serious contenders?

If it does that, the app is working.

## The Main Product Insight

The smartest part of the original plan was not the ranking engine.

It was this:

`Why is this school still on the list?`

That is the core discipline mechanism.

Build around that, plus fast visit capture, and you get most of the value with a fraction of the complexity.

## Final Recommendation

Build the simple version first:

- board-first
- visit-first
- file-based
- no database
- no heavy scoring logic

Ship quickly. Use it on real schools. Then let actual family behavior tell us what the next feature should be.
