# Job-Site Redesign Design

## Goal

Create a new job-focused personal site direction for `tenglin01.github.io` that targets U.S. Data Analyst / BI hiring managers, feels more human and editorial, and does not overwrite the current live site during design and build.

## Scope

This redesign is limited to a parallel `v2` site experience built from the current site as a base. The existing site remains intact until the new version is reviewed and explicitly chosen for launch.

In scope:

- A new job-focused homepage direction
- A simplified, recruiter-oriented information architecture
- A lighter editorial visual language
- Revised content hierarchy for work, projects, about, and resume access
- A safe development path that preserves the current site

Out of scope:

- Rewriting every historical page in the existing site
- Expanding the site into a blog, research archive, or academic portal
- Launch/migration decisions beyond preparing the redesign for review

## User And Hiring Target

Primary audience:

- U.S. Data Analyst / BI / reporting-oriented hiring managers and recruiters

Secondary audience:

- General professional contacts who need a fast summary of profile, experience, and portfolio

This audience should understand within 30 seconds:

- what Teng Lin does
- which roles he fits
- whether he has practical experience
- where to click next

## Design Direction

Chosen direction:

- Job-search focused
- More human in tone
- Editorial-style layout
- Light, restrained, professional presentation

Rejected directions:

- Academic-first presentation that overemphasizes Columbia and publications
- Metric-card-heavy homepage treatment
- Aggressive “growth hacker” or flashy product-marketing portfolio styling

## Positioning

Primary positioning statement:

`Data analyst focused on practical reporting, BI, and business decision support.`

Rationale:

- It directly maps to the target job family
- It sounds employable rather than academic
- It is specific without sounding inflated
- It supports both recruiter scanning and deeper portfolio exploration

Supporting positioning principles:

- Columbia should function as credibility, not the headline
- Business usefulness should appear before technical depth
- Copy should sound like a clear professional introduction, not like pasted resume bullets

## Information Architecture

Recommended primary navigation:

- Home
- Work
- Projects
- Resume
- About

Pages to de-emphasize or remove from primary navigation:

- Publications
- archive/tag/category-style utility pages
- academic-template navigation items that do not support hiring conversion

Page roles:

### Home

Purpose:

- establish role fit immediately
- create a strong first impression
- route visitors to work samples and resume

Content blocks:

- hero
- short credibility/supporting summary
- selected work
- selected projects
- compact about/contact bridge

### Work

Purpose:

- present experience as business-facing case studies rather than resume bullet dumps

Content style:

- short context
- responsibilities
- business effect
- tools used only where relevant

### Projects

Purpose:

- show practical analytics ability with a tight, curated set of examples

Selection rule:

- favor projects that reinforce reporting, dashboarding, forecasting, or analysis for decision support
- avoid turning this page into a miscellaneous archive

### Resume

Purpose:

- provide direct access to a recruiter-ready PDF or equivalent resume destination

Rule:

- easy to access, but not visually dominant over the site narrative

### About

Purpose:

- provide a short professional narrative with more personality than the homepage

Rule:

- concise and readable
- not a second full resume

## Homepage Design

### Hero Structure

The homepage hero should use a two-part editorial layout:

- left: narrative headline, supporting copy, primary actions
- right: lightweight summary module with background and fit signals

Hero elements:

- small label / identity line
- primary headline
- short supporting paragraph
- `View Work` CTA
- `Resume` CTA
- compact summary module with Columbia, role focus, core tools, and location/job-target context

### Hero Copy Tone

Tone requirements:

- professional
- calm
- credible
- conversational enough to feel human
- not academic or over-optimized

Tone to avoid:

- “specializing in...” academic phrasing
- inflated claims
- stiff corporate jargon
- generic personal-brand slogans

### Homepage Flow After Hero

The section immediately after the hero should be `Selected Work`, not a skills table.

Reason:

- recruiter value is driven by proof of experience and problem-solving
- skills tables are useful support, but weak opening content

Proposed flow:

1. Hero
2. Selected Work
3. Selected Projects
4. Short About / Working Style section
5. Resume / Contact bridge

## Visual Language

### Look And Feel

The visual style should feel like a restrained editorial homepage rather than an academic Jekyll template.

Characteristics:

- generous whitespace
- strong typography hierarchy
- narrow, readable text measure
- fewer boxed UI components
- lower reliance on template defaults

### Tone

The page should feel:

- sharp but approachable
- professional without looking corporate-stock
- more designed than a resume page
- more useful than a mood-board portfolio

### Color Direction

Recommended palette direction:

- warm off-white or soft paper background
- deep charcoal / ink body text
- one low-saturation accent color

Avoid:

- purple-heavy default AI-site palette
- dark-mode-first styling
- loud SaaS gradients

### Typography Direction

Typography should support an editorial feel:

- expressive but readable headline face
- clean body text with strong readability
- subtle contrast between display and body typography

Avoid:

- default-feeling product UI font stacks as the sole personality
- overly decorative typography that weakens hiring readability

## Content Strategy

### Messaging Priorities

Priority order:

1. practical analyst / BI fit
2. clarity and usefulness of work
3. Columbia as trust signal
4. technical tools and research as support

### Experience Framing

Experience should be rewritten for web reading:

- focus on what the work was for
- explain what changed because of the work
- keep tool mentions subordinate to outcome and problem context

### Project Framing

Projects should read like concise portfolio cases:

- challenge
- analysis approach
- result or insight
- why it matters

### Columbia And Publications

Columbia should remain visible, but not dominate the page title or first read.

Publications can remain accessible, but they should not occupy a top-priority hiring position in the new structure.

## Build Strategy

The redesign must not replace the current site during the build phase.

Recommended implementation approach:

- create a separate redesign workspace based on the current repository
- build the new site version in parallel
- keep the existing production-facing site untouched
- review the redesign independently before any merge or deployment decision

Preferred structure options, in order:

1. duplicate working repo for a dedicated redesign track
2. isolated redesign branch with careful separation
3. same-repo direct overwrite (not recommended)

Chosen recommendation:

- dedicated parallel redesign workspace/repo copy

Reason:

- safest for preserving the current site
- allows larger visual changes without fear of regression
- easier to compare old vs new before launch

## Components And Responsibilities

Planned redesign responsibilities by page/component:

- homepage hero: role positioning and first-impression clarity
- selected work section: recruiter proof of practical experience
- selected projects section: curated portfolio evidence
- navigation: simplified routing to hiring-relevant destinations
- resume access: low-friction recruiter action
- about page: supporting narrative and personality

## Data Flow

Content flow for the redesign:

- existing resume, experience, and project material are adapted from current site content
- the homepage becomes the primary entry point and summary layer
- secondary pages provide drill-down detail without repeating the entire homepage

This is mostly a content and presentation redesign, not a back-end or data-model redesign.

## Error Handling And Risks

Main risks:

- redesign still feels too close to the academic template
- homepage copy becomes resume-like again during implementation
- Columbia/publications regain too much prominence
- too much visual polish reduces clarity for recruiters
- parallel build drifts from current source content and becomes hard to maintain

Mitigations:

- keep homepage content intentionally short
- enforce page-role boundaries
- compare redesign directly against current homepage during review
- preserve old site untouched until a deliberate replacement decision

## Testing And Review Criteria

The redesign is successful if:

- a recruiter can identify role fit in under 10 seconds
- homepage feels like a designed personal site, not a markdown resume
- work and projects are easier to scan than in the current site
- Columbia supports credibility without leading the whole story
- current production site remains unchanged during redesign work

Review checkpoints:

- homepage first impression
- navigation usefulness
- section ordering
- copy tone
- resume discoverability
- old-site preservation

## Recommended Implementation Sequence

1. create parallel redesign workspace
2. redesign homepage layout and copy first
3. reshape navigation and page priorities
4. rewrite `Work` page into case-style summaries
5. curate and rewrite `Projects`
6. shorten and humanize `About`
7. review side-by-side against current site before any deployment decision

## Decision Summary

Final approved design choices:

- build a new parallel site, not an overwrite
- target U.S. data analyst / BI hiring managers
- use a lighter editorial visual style
- keep a human but professional tone
- use the headline:

`Data analyst focused on practical reporting, BI, and business decision support.`

- make `Selected Work` the first major homepage section after the hero
