# Owen College Tracker App Plan

## Product Summary

Build a private web app at `colleges.owenshowalter.com` that turns the current markdown-based college tracker into a personal decision lab for Owen and family.

This should feel like:

- Trello for schools
- a preference-clarifying decision tool
- a lightweight high-school roadmap planner

This should **not** feel like:

- a counselor database
- a generic college-ranking site
- a bloated CRM

The product job is not to tell Owen the "right" school. The product job is to help him:

- clarify preferences
- compare tradeoffs
- organize research and visit notes
- track how opinions change over time
- connect college decisions to his high-school roadmap

## Why this is worth building

You already have the hard part: thoughtful family context, a strong initial school list, structured school data, visit templates, and background material. Right now that information is spread across markdown, YAML, and lists. The app should make that work more usable without discarding it.

The biggest leverage is not more data. It is better decision-making:

- What does Owen actually care about?
- Which schools are still alive for real reasons versus inertia?
- Where do Owen and parents agree or diverge?
- Is the high-school plan supporting the kinds of schools he may want?

That makes this a very good candidate for a focused internal app.

## Product Principles

1. Private by default  
This is family decision-making with notes about a minor, visits, impressions, and strategy. Treat it as a private tool from day one.

2. Opinionated, not bloated  
The app should gently force clarity with prompts like "why is this still on the list?" and tradeoff questions, instead of becoming an endless form builder.

3. Preserve existing work  
The current repo is valuable source material. The app should import from it rather than replace it manually school by school.

4. Personal, warm, a little playful  
Less beige counselor portal. More "clubhouse for making a big life decision."

5. Human judgment first  
The scoring system should support reflection, not pretend to be objective truth.

## Users

### Primary user

Owen

Goals:

- keep schools organized
- react to schools quickly
- compare options
- notice what he actually values
- track classes, projects, and milestones

### Secondary users

Anthony and Chelsea

Goals:

- add context and guidance without taking over
- compare their judgment with Owen's
- keep the search disciplined
- connect school decisions to academic planning

## Product Scope

The first version should be exactly three core areas:

1. `Board`
2. `Priorities`
3. `Roadmap`

That is the right shape. It is coherent, differentiated, and buildable.

## Core UX

### Tab 1: Board

This is the home screen and daily-use surface.

Purpose:

- organize the school universe visually
- keep research and visit momentum high
- make list management feel alive instead of administrative

Recommended columns:

- Dream / Reach
- Strong Fit
- In the Mix
- Need to Research
- Tour Soon
- Applying
- Not a Fit

Notes:

- `In the Mix` is important because it captures real contenders without pretending certainty too early.
- `Not a Fit` should behave like an archive, not a trash can.
- I would not use both `Need to Research` and `Researching`; pick one.

Each school card should include:

- school name
- school type tags: public, private, LAC, technical, international
- size tag
- location tag
- vibe tags: STEM, collaborative, intense, classic campus, flexible, pre-professional
- visit status
- Owen gut score
- parent score
- combined fit score
- "why still on list?" status

Card interactions:

- drag and drop between columns
- quick reactions like `too intense`, `great engineering`, `beautiful campus`, `feels nerdy in a good way`, `too pre-professional`, `surprisingly warm`
- expand for notes
- open detail drawer or school page

Important opinionated rule:

Every live school should have one current reason it remains alive. If that field is empty, the card gets a subtle warning state.

### Tab 2: Priorities

This is the differentiator.

Purpose:

- help Owen discover preferences instead of forcing fake certainty too early
- turn vague instincts into explicit tradeoffs
- support family discussion without flattening disagreement

This area should have three modules:

#### A. Priority ranking

Start with 5 to 6 default categories:

- academic strength
- campus vibe
- flexibility to explore
- strength in engineering / CS / math
- social fit
- distance / location

Optional later categories:

- cost / merit aid
- school spirit
- weather
- writing / humanities strength
- business access
- research opportunities

Key rule:

Categories are rank-ordered, not independently weighted. The app derives weights from ranking.

Why:

People are bad at saying everything is a 9/10 priority. Forced ranking creates signal.

#### B. Pairwise tradeoff prompts

This is the smartest feature in the product.

Examples:

- stronger CS program vs more beautiful campus
- warmer weather vs more prestige
- more flexible curriculum vs more structured excellence
- more collaborative culture vs more intense/high-powered culture

These should be lightweight and recurring, not a giant one-time quiz.

Output:

- updated inferred preference weights
- a short explanation of what the app thinks Owen currently values most
- a confidence indicator showing whether the profile is still early and unstable

#### C. School scoring and disagreement view

Each school gets:

- Owen score by category
- parent score by category
- combined score
- biggest disagreement categories

This creates useful and healthy tension:

- Owen loves it
- parents are cautious
- parents love it
- Owen is unconvinced

Do not hide disagreement. Surface it clearly and productively.

### Tab 3: Roadmap

This is the grounding tab that keeps the app from becoming only vibes and rankings.

Purpose:

- connect school ambitions to real next steps
- keep rigor and optionality visible
- reduce overload risk

Core sections:

- high-school timeline by semester
- completed classes
- planned classes
- extracurriculars
- testing milestones
- summer plans
- projects / passions

Questions this tab should answer:

- Is the academic story coherent?
- Is he preserving optionality for engineering and highly selective schools?
- Is he overloading?
- Are there missing ingredients?
- Is there enough evidence of depth, not just rigor?

The Roadmap tab should include:

#### Semester planner

- 9th complete
- 10th planned
- 11th draft
- 12th placeholder

#### Milestone tracker

- testing plan
- visits
- summer programs
- project launches
- application milestones later on

#### Project shelf

- coding ideas
- GitHub links
- maker projects
- possible summer builds

This matters because it connects Owen's real interests to future application storytelling.

## Recommended MVP

The MVP should be intentionally smaller than the brainstorm.

### MVP features

1. Board with drag-and-drop school cards
2. School detail page
3. Basic import from existing `schools.yaml`
4. Basic visit notes import from `visits/*.md`
5. Priority ranking with 6 forced-ranked categories
6. Weighted ranked list output
7. Simple disagreement view: Owen vs parents
8. Basic roadmap by semester
9. Private login

### Deliberately out of MVP

- AI-generated school summaries
- automated admissions odds
- rich charts everywhere
- essay tracking
- application document management
- public sharing
- mobile app
- fancy recommendation engine

The pairwise tradeoff prompts are a high-value feature, but they can land in `v1.1` if needed. If build speed becomes a concern, ship ranking first and tradeoff prompts second.

## Information Architecture

### Main routes

- `/` → Board
- `/priorities`
- `/roadmap`
- `/schools/[slug]`
- `/compare`
- `/archive`
- `/settings`

### School detail page

The school detail page should unify what is currently split across the repo:

- identity and structured facts
- fit notes
- visit notes
- ratings
- reactions
- why still on list
- concerns
- standout moments
- linked files or imported markdown excerpts

Suggested sections:

- Overview
- Fit
- Visit Notes
- Academics
- Campus Life
- Logistics
- Family Notes
- Decision History

## Data Strategy

The app should start from the current repo, not from manual re-entry.

### Existing assets worth preserving

- [`data/schools.yaml`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/data/schools.yaml)
- [`data/schema.md`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/data/schema.md)
- [`schools/`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/schools)
- [`visits/`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/visits)
- [`lists/`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/lists)
- [`owen-background/`](/Users/santhonys/Projects/Owen/colleges/owen-college-tracker/owen-background)

### Migration recommendation

Do a one-way seed import at first:

- YAML becomes structured school records
- school markdown becomes research notes
- visit markdown becomes visit records
- list membership becomes initial board columns

Do not try to build perfect markdown round-trip sync in v1.

That would add complexity without much value.

### Proposed data model

#### `profiles`

- `id`
- `name`
- `role` such as `owen`, `dad`, `mom`

#### `schools`

- `id`
- `slug`
- `name`
- `type`
- `setting`
- `city`
- `state_or_country`
- `size_undergrad`
- `tier`
- `board_status`
- `visit_status`
- `why_still_on_list`
- `summary`
- `created_at`
- `updated_at`

#### `school_tags`

- `id`
- `school_id`
- `tag_type`
- `tag_value`

Examples:

- vibe
- academic focus
- size
- location

#### `school_metrics`

- `school_id`
- `acceptance_rate`
- `ranking`
- `middle_50_act`
- `middle_50_sat`
- `estimated_net_price`
- `greek_life_pct`
- `housing_years`
- `food_rating`
- `distance_from_home_miles`

#### `school_notes`

- `id`
- `school_id`
- `author_profile_id`
- `note_type`
- `body`
- `created_at`

Note types:

- research
- reaction
- parent_note
- owen_note
- archive_reason
- visit_takeaway

#### `visits`

- `id`
- `school_id`
- `visit_date`
- `status`
- `surprised_me`
- `could_see_myself_here`
- `students_seemed_happy`
- `standout_moments`
- `concerns`

#### `priority_categories`

- `id`
- `name`
- `active`
- `sort_order`

#### `priority_rankings`

- `id`
- `profile_id`
- `category_id`
- `rank`
- `derived_weight`
- `created_at`

#### `school_scores`

- `id`
- `school_id`
- `profile_id`
- `category_id`
- `score`
- `rationale`
- `created_at`

#### `tradeoff_responses`

- `id`
- `profile_id`
- `prompt_a`
- `prompt_b`
- `winner`
- `strength`
- `created_at`

#### `roadmap_semesters`

- `id`
- `label`
- `school_year`
- `season`
- `notes`

#### `roadmap_items`

- `id`
- `semester_id`
- `item_type`
- `title`
- `status`
- `rigor`
- `link`
- `notes`

Item types:

- class
- extracurricular
- test
- summer_plan
- project
- milestone

## Technical Recommendation

### Recommended stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Supabase Postgres
- Supabase Auth
- Vercel deployment

Why this stack:

- fast to build
- easy to deploy
- strong fit for a private internal tool
- clean support for server-rendered pages plus interactive client features
- good enough database and auth without creating platform sprawl

I checked current official docs before locking this in:

- Next.js App Router docs: [nextjs.org/docs/app](https://nextjs.org/docs/app)
- Next.js getting started: [nextjs.org/docs/app/getting-started](https://nextjs.org/docs/app/getting-started)
- Supabase with Next.js quickstart: [supabase.com/docs/guides/getting-started/quickstarts/nextjs](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- Tailwind with Next.js guide: [tailwindcss.com/docs/guides/nextjs](https://tailwindcss.com/docs/guides/nextjs)
- Vercel custom domain setup: [vercel.com/docs/domains/set-up-custom-domain](https://vercel.com/docs/domains/set-up-custom-domain)

### Auth recommendation

Use private auth from the start.

Recommended approach:

- Supabase Auth with email magic links
- allowlist only the family email addresses
- no self-signup

Why:

- the content is personal
- family notes should not be public
- this is low-friction and still secure enough for the use case

### Deployment recommendation

Deploy on Vercel and attach the custom domain `colleges.owenshowalter.com`.

Recommended environment split:

- Production: `colleges.owenshowalter.com`
- Preview: default Vercel preview URLs per branch

## Product Decisions I Recommend

### Decision 1: Use board status, not admissions buckets, as the main organizing layer

The home screen should reflect current decision state, not admissions probability. A school can be a reach and still be a strong fit.

Admissions-likelihood buckets can exist as a field, but not as the main board columns.

### Decision 2: Show Owen and parent views separately

Do not collapse all scoring into one family score too early. The disagreement is useful.

### Decision 3: Preserve "gut feel" but constrain it

Gut feel matters. But it should sit next to explicit reasons, not replace them.

### Decision 4: Treat archive history as first-class

A removed school should keep:

- removal reason
- who removed it
- date removed

That prevents re-litigating dead schools without context.

### Decision 5: Make Roadmap practical, not counselor-theoretical

The roadmap should stay lightweight and honest. It is there to support decisions, not simulate an admissions office.

## Visual Direction

Tone:

- warm
- thoughtful
- slightly playful
- calm confidence
- zero enterprise-SaaS energy

Design language:

- card-based layout
- soft but intentional color system
- lots of tags and badges
- roomy spacing
- friendly typography
- lightweight charts only where they help

Product personality:

- "personal operating system"
- "decision clubhouse"
- "college search studio"

Avoid:

- beige counselor UI
- over-decorated teen aesthetic
- dashboard clutter
- fake productivity chrome

## Suggested Screens

1. Board home
2. School detail
3. Priorities ranking screen
4. Pairwise tradeoff screen
5. Ranked results view
6. Disagreement view
7. Roadmap timeline
8. Archive / removed schools view

## Delivery Plan

### Phase 0: Foundation and import

Goal:

Stand up the app skeleton and import current data.

Deliverables:

- Next.js app scaffold
- Supabase project
- base schema
- seed/import script for `schools.yaml`
- import script for school and visit markdown
- private auth
- initial board view with imported schools

### Phase 1: MVP

Goal:

Make the app genuinely usable by the family.

Deliverables:

- drag-and-drop board
- school detail pages
- notes and reactions
- basic ranking engine with forced category ordering
- combined ranked list
- roadmap tab with semester plans

### Phase 2: Decision engine

Goal:

Make the app smarter about tradeoffs and opinion shifts.

Deliverables:

- pairwise tradeoff prompts
- inferred weights refresh
- disagreement meter
- compare mode for two schools
- "why still on list?" enforcement

### Phase 3: Polish and memory

Goal:

Make it feel excellent and longitudinal.

Deliverables:

- snapshot over time
- archive history
- visit debrief improvements
- higher-quality charts
- nicer microcopy and onboarding

## Implementation Risks

### Risk 1: Overbuilding the scoring system

If you try to make it mathematically perfect, the app will become heavy and fake-precise.

Mitigation:

Keep the scoring simple and legible. Let users see why a score exists.

### Risk 2: Turning the roadmap into busywork

If the roadmap demands too much maintenance, it will rot.

Mitigation:

Keep roadmap entries short and milestone-based.

### Risk 3: Losing existing repo value

If the app requires total manual re-entry, momentum dies.

Mitigation:

Import from the repo first.

### Risk 4: Treating parents and Owen as one voice

That throws away the most interesting part of the product.

Mitigation:

Design for multi-perspective scoring from the beginning.

## Success Criteria for v1

The app is successful if, after a few weeks of use, it helps answer:

- Which 10 to 15 schools are genuinely alive?
- Why is each one still alive?
- What matters most to Owen right now?
- Where do family opinions diverge?
- Is the current high-school plan aligned with the current college direction?

If the app can do that well, it is already a win.

## Recommended First Build Sequence

1. Scaffold app and auth
2. Import `schools.yaml`
3. Build board UI
4. Build school detail page
5. Import visit notes and research notes
6. Build priorities tab with forced ranking
7. Build ranked output
8. Build roadmap tab
9. Add disagreement view
10. Add pairwise prompts

## Final Recommendation

The right first version is:

**Board + Priorities + Roadmap**

That is enough product. It has a real point of view, uses the work already in this repo, and gives you a clear path to a private app that feels both useful and personal.

If we build it in that order, this can become a genuinely good family decision tool instead of just a prettier spreadsheet.
