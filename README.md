# Owen's College Tracker

A structured system for tracking Owen's college search — from initial research through campus visits to final decisions.

> **This is a private family repo.** For Anthony, Chelsea, and Owen.

---

## How It Works

### The Workflow

```
Research → Schedule Visit → Visit → Debrief → Rate → Compare → Decide
```

1. **Add a school** — Run the script or copy templates manually
2. **Research** — Fill in objective data in `schools.yaml` and notes in `schools/{name}.md`
3. **Schedule & visit** — Update visit status, take notes during the trip
4. **Debrief** — Complete the visit report in `visits/{name}-visit.md` (ideally same day)
5. **Rate & compare** — Score in `schools.yaml`, update the decision matrix
6. **Narrow the list** — Move schools between `lists/` files as decisions solidify

### Adding a New School

**Option A: Run the script**
```bash
./scripts/new-school.sh "University of Florida"
```
This creates the school file, visit template, and YAML placeholder automatically.

**Option B: Manual**
1. Copy `schools/_template.md` → `schools/{school-slug}.md`
2. Copy `visits/_template.md` → `visits/{school-slug}-visit.md`
3. Add an entry to `data/schools.yaml`

---

## File Organization

```
owen-college-tracker/
├── schools/          # One markdown file per school (research + impressions)
├── data/
│   ├── schools.yaml  # Single source of truth for structured/comparable data
│   └── schema.md     # Field definitions for schools.yaml
├── visits/           # Post-visit debrief reports
├── comparisons/      # Decision matrix and side-by-side views
├── lists/            # School lists at each stage (initial → visit → shortlist)
├── research/         # General resources, links, articles
└── scripts/          # Automation helpers
```

---

## Status Indicators

| Emoji | Meaning |
|-------|---------|
| ✅ | Visited |
| 📅 | Visit scheduled |
| 🎯 | Shortlisted |
| ❌ | Removed from consideration |
| ⏳ | Researching |
| 💰 | Strong financial aid prospect |

---

## Scoring Guide

Schools are rated on a **1–10 scale** in two dimensions:

- **Owen's Rating** — His gut feeling and personal fit
- **Parent Rating** — Anthony + Chelsea's assessment of quality, value, and fit

The **decision matrix** (`comparisons/decision-matrix.md`) uses weighted categories to produce a composite score. Default weights are tuned for Owen's priorities but can be adjusted anytime.

### Tier Definitions

| Tier | Meaning |
|------|---------|
| **Reach** | Acceptance rate makes admission uncertain |
| **Target** | Good chance of admission, solid fit |
| **Safety** | High likelihood of admission + affordable |

---

## Tips for Mobile Editing

- Visit reports are designed for quick capture — fill in the highlights, flesh out later
- Use the GitHub mobile app to edit markdown files directly
- `schools.yaml` is best edited on desktop but quick field updates work on mobile
- Issue templates can be filled out from your phone right after a visit
