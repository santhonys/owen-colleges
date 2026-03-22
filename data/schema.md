# schools.yaml Schema Reference

All fields are optional except `name`. This document describes every field available in `data/schools.yaml`.

---

## Identity

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | **Required.** Full school name |
| `location.city` | string | City where the main campus is located |
| `location.state` | string | Two-letter state abbreviation |
| `type` | enum | `university` · `lac` (liberal arts college) · `technical` |
| `setting` | enum | `urban` · `suburban` · `rural` · `college-town` |
| `size_undergrad` | integer | Total undergraduate enrollment |
| `campus_vibe` | string[] | 1–2 word descriptors (e.g., "preppy", "chill", "intense") |

## Academics

| Field | Type | Description |
|-------|------|-------------|
| `us_news_ranking` | integer | US News National or LAC ranking |
| `acceptance_rate` | float | Decimal (0.35 = 35%) |
| `middle_50_sat` | string | Range as "low-high" (e.g., "1250-1420") |
| `middle_50_act` | string | Range as "low-high" (e.g., "28-32") |
| `student_faculty_ratio` | string | Formatted as "N:1" |
| `popular_majors` | string[] | Most common undergraduate majors |
| `strengths` | string[] | Notable programs, departments, or academic areas |
| `honors_program` | boolean | Whether an honors college/program exists |
| `research_opportunities` | string | Free-text notes on undergrad research access |

## Financial

| Field | Type | Description |
|-------|------|-------------|
| `tuition_oop` | integer | Published out-of-pocket (sticker) tuition + fees per year |
| `estimated_net_price` | integer | Estimated net price after typical aid (use their NPC) |
| `merit_scholarship_available` | boolean | Whether merit-based scholarships are offered |
| `need_blind` | boolean | Need-blind admissions policy |
| `meets_full_need` | boolean | Commits to meeting 100% of demonstrated need |
| `financial_notes` | string | Anything notable about cost, aid, or scholarships |

## Campus Life

| Field | Type | Description |
|-------|------|-------------|
| `housing_guarantee_years` | integer | Number of years housing is guaranteed (typically 1-4) |
| `greek_life_pct` | float | Percentage of students in Greek life (0.15 = 15%) |
| `d1_sports` | boolean | Division I athletics |
| `club_sports_notable` | string[] | Notable club sports or intramural offerings |
| `food_rating` | integer | Dining quality, 1-10 scale (from Niche, students, etc.) |
| `campus_safety_notes` | string | Safety observations, Clery Act notes, general feel |

## Logistics

| Field | Type | Description |
|-------|------|-------------|
| `distance_from_home_miles` | integer | Driving distance from home in miles |
| `drive_time` | string | Approximate drive time (e.g., "4h", "6h30m") |
| `nearest_airport` | string | IATA code of the closest commercial airport |
| `visit_date` | date | Date of campus visit (YYYY-MM-DD) |
| `visit_status` | enum | `not-scheduled` · `scheduled` · `visited` · `declined` |

## Our Assessment

*These fields are populated after visiting the school.*

| Field | Type | Description |
|-------|------|-------------|
| `owen_rating` | integer | Owen's overall rating, 1-10 |
| `parent_rating` | integer | Anthony + Chelsea's overall rating, 1-10 |
| `fit_notes` | string | Free-text on overall fit |
| `concerns` | string[] | Specific concerns or red flags |
| `standout_moments` | string[] | Memorable positives from the visit |
| `would_apply` | enum | `yes` · `no` · `maybe` |
| `tier` | enum | `reach` · `target` · `safety` |
