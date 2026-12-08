# 0001. Cyberpunk AI portfolio redesign

**Date**: 2026-12-08
**Status**: In Progress

## Summary

Rebuild the portfolio as a cinematic professional interface inspired by the visual language of Cyberpunk 2077. Position Mahnoor first as a Senior AI Engineer and AI Solutions Architect, then prove that claim through a career story, selected systems, and delivery leadership. Preserve the existing React application, analytics, accessibility, contact form, and deployment setup.

## Context

The current portfolio presents Mahnoor as a Backend and AI Engineer. Its minimal Ollama inspired design and general full stack language no longer match her senior positioning or current work.

The new site must speak to founders seeking AI expertise and recruiters hiring senior talent. It must explain a credible progression from backend foundations, through complete product delivery, into AI systems and execution leadership. The design should feel memorable without becoming a game imitation or reducing professional trust.

The site is a static React and TypeScript application with content in `src/content/site.ts`, Tailwind tokens, anime.js motion, PostHog analytics, Web3Forms contact delivery, and Vercel hosting. The redesign should reuse this stack and avoid new runtime dependencies.

## Requirements

**User stories**

1. As a founder, I want to understand Mahnoor's AI architecture and automation capabilities so I can decide whether to discuss a project.
2. As a recruiter, I want to see a clear senior career progression and evidence of technical leadership so I can assess role fit quickly.
3. As a visitor using a keyboard, small screen, or reduced motion setting, I want the full experience without blocked content or excessive effects.

**Acceptance criteria**

1. **AC 1**: The hero identifies Mahnoor as a Senior AI Engineer and AI Solutions Architect, states more than three years of experience, and leads with an invitation to discuss an AI project or architecture challenge.
2. **AC 2**: The page tells one chronological story through Backend Foundations, Full Stack Delivery, AI Systems Engineering, and AI Leadership, using the supplied role dates and responsibilities without naming NDA client companies.
3. **AC 3**: The experience area includes the independent engineering period, the VORTEX TECH apprenticeship, and the NetOps Technology leadership role, while presenting overlaps honestly rather than implying a false sequence.
4. **AC 4**: AI capabilities receive primary visual emphasis, especially RAG, AI agents, automation, model integration, secure APIs, evaluation, monitoring, cost control, and human review workflows.
5. **AC 5**: Leadership proof covers delivery systems, cross functional execution, technical roadmaps, production reliability, and translating business requirements into engineering work.
6. **AC 6**: Project presentation leads with AI projects, then uses selected full stack and systems projects as evidence of engineering depth.
7. **AC 7**: The site uses a cinematic professional cyberpunk visual system with a dark dominant canvas, controlled amber and cyan accents, angular framing, technical labels, atmospheric grid or scan textures, and restrained glitch effects.
8. **AC 8**: The redesign does not copy protected Cyberpunk 2077 logos, characters, names, artwork, interface screens, or proprietary assets.
9. **AC 9**: The page order is Hero, Career Evolution, AI Capabilities, Selected Systems, Leadership Proof, Technical Stack, and Contact.
10. **AC 10**: The portrait is removed and the hero remains visually intentional through typography, interface composition, and original decorative treatments.
11. **AC 11**: The existing contact form remains functional and is presented as a secure transmission panel with clear idle, sending, success, validation, and network error states.
12. **AC 12**: Existing PostHog events, résumé access, social links, SEO metadata, structured data, sitemap behavior, and Vercel configuration continue to work with updated positioning.
13. **AC 13**: The page works from 320 pixels upward, supports keyboard navigation, retains visible focus states, meets WCAG 2.2 AA contrast targets, and respects reduced motion preferences.
14. **AC 14**: Automated tests, TypeScript checks, lint checks, and the production build pass after the redesign.

## Options considered

### Option 1: Refine the current minimal design

Keep the existing section structure and apply cyberpunk colors and decorative details.

**Pros**

1. Smallest implementation risk.
2. Most existing components remain untouched.

**Cons**

1. The old information hierarchy would continue to position Mahnoor too broadly.
2. Surface styling alone would not create a convincing career narrative.

### Option 2: Recompose the existing application

Keep the React stack and useful infrastructure, but rebuild the content hierarchy, design tokens, and section composition around the new senior AI narrative.

**Pros**

1. Creates a distinct identity without replacing proven infrastructure.
2. Lets the story, visual system, SEO, and conversion path reinforce the same positioning.

**Cons**

1. Most page level components and visual tests require revision.
2. Atmospheric effects need careful performance and accessibility limits.

### Option 3: Replace the application with a new stack

Start again with a different framework and component system.

**Pros**

1. Maximum structural freedom.

**Cons**

1. Adds migration risk with no user benefit.
2. Rebuilds analytics, form behavior, SEO, and deployment without solving a technical limitation.

## Decision

**Chosen option**: Option 2, recompose the existing application.

Retain React, TypeScript, Vite, Tailwind, anime.js, PostHog, Web3Forms, and Vercel. Replace the current content hierarchy and design language in place.

**Implementation skills**: `frontend-design` (`/Users/mac/.agents/skills/frontend-design/SKILL.md`)

## Rationale

The current stack already supplies every capability the redesign needs. The problem is positioning and composition, not framework capability. Recomposition gives the page a new identity while preserving tested behavior and keeping rollback simple.

The visual direction should borrow atmosphere, hierarchy, and industrial interface ideas from cyberpunk media while remaining original. The runner up is a lighter restyle of the current page, but that would leave the weak narrative structure intact.

## Feature design

### Narrative architecture

| Chapter | Career evidence | Message |
|---|---|---|
| Backend Foundations | Python APIs, authentication, PostgreSQL, secure services | Reliable systems came first |
| Full Stack Delivery | React, TypeScript, Shopify, complete digital products | Backend depth expanded into complete product ownership |
| AI Systems Engineering | RAG, agents, model integrations, evaluation, automation | Product delivery became intelligent systems delivery |
| AI Leadership | NetOps execution leadership, roadmaps, quality, release workflows | Technical depth now guides teams and business outcomes |

The independent work from July 2023 through September 2026 forms the long running spine of the story. Shorter engagements appear as anonymized mission records within that period. The VORTEX TECH apprenticeship appears as a focused machine learning chapter. NetOps Technology appears as the current leadership chapter from September 2026 onward. Overlapping dates remain visible.

### Page composition

| Section | Purpose | Primary elements |
|---|---|---|
| Hero | Establish senior positioning in seconds | Large name, title, more than three years marker, availability, main contact action, résumé action, original system status graphic |
| Career Evolution | Tell the progression | Four chapter timeline, role records, dates, locations, concise outcomes |
| AI Capabilities | Show current specialist value | AI architecture, RAG and knowledge systems, agents and automation, model integration and evaluation |
| Selected Systems | Prove delivery depth | AI projects first, then selected platform and systems projects |
| Leadership Proof | Support seniority | Execution principles, delivery systems, cross functional leadership, business translation |
| Technical Stack | Make depth scannable | AI, backend, data, infrastructure, frontend delivery support |
| Contact | Convert qualified interest | Secure transmission form, email, LinkedIn, GitHub |

### Visual system

Use an industrial control room archetype with editorial spacing. The canvas is near black with layered graphite surfaces. Warm amber is the primary signal color for identity and action. Electric cyan is reserved for data, links, and active system states. Red appears only for errors or warnings.

Use Oxanium for major headings, IBM Plex Sans for body copy, and JetBrains Mono for metadata. Add the two required Fontsource packages and self host them through the existing import pattern. Remove Inter and Nunito from the active page typography after the replacement is verified.

Create atmosphere with CSS only: a fine grid, soft edge glow, subtle noise, clipped corners, coordinate labels, and sparse scan lines. Use one orchestrated entry sequence and restrained scroll reveals. Glitch treatment should occur only on a short decorative layer, never on body copy or continuously.

All colors, spacing, corner cuts, glow strengths, and motion timings belong in semantic CSS variables or Tailwind tokens. The page uses one dark theme. Remove the theme toggle and retain accessible contrast through the dark palette instead of maintaining a second visual system.

### Component inventory

| Component | Action |
|---|---|
| Header | Restyle as a compact system navigation bar, remove the theme toggle, and update section links |
| Hero | Replace portrait split with asymmetric typographic composition and system status visual |
| Career timeline | Replace the current two generic experience entries with four narrative chapters and role records |
| Capability grid | Adapt service cards into AI capability modules |
| Project cards | Restyle and reorder, preserving project analytics |
| Leadership panel | Add a dedicated proof section using supplied NetOps responsibilities |
| Skills explorer | Refocus categories around AI architecture first and restyle as a capability console |
| Contact form | Preserve behavior and tests, replace presentation with a transmission panel |
| Reveal and counters | Reuse with revised motion values and reduced motion behavior |

### Content rules

1. Lead with Senior AI Engineer and AI Solutions Architect everywhere that defines identity.
2. Use more than three years of experience in visible copy and structured data.
3. Do not describe Mahnoor as a full stack developer. Full stack delivery appears as supporting breadth within the career story.
4. Do not publish NDA client names. Describe those engagements by problem class and outcome.
5. Do not invent quantified business results that were not supplied.
6. Keep role dates, company names for public positions, employment type, and remote locations aligned with the supplied history.
7. Use present tense only for the NetOps role and current availability statements.

### Data model sketch

No persistent data model changes are required. Expand the typed content model in `src/content/site.ts` with static structures for career chapters, roles, capability modules, and leadership proof. Keep projects, skills, profile, social links, and contact copy as typed static content.

### State transitions

Contact form state remains `idle`, `sending`, `sent`, or `error`. Skill selection remains a single active category. Theme state and its toggle are removed because the approved interface uses one dark visual system.

### Interface surface

No new backend or public API is required. The existing Web3Forms submission and PostHog event surface remain in place. Navigation anchors change to the new section identifiers, and analytics section values update to match them.

### Value sourcing

| Displayed value | Source |
|---|---|
| Name, title, email, availability, résumé | `profile` in `src/content/site.ts` |
| Experience duration | Fixed approved copy based on the supplied July 2023 career start |
| Career chapters and role dates | Supplied LinkedIn history, rewritten in `src/content/site.ts` |
| Anonymized engagement evidence | Supplied engagement descriptions without company names |
| AI capabilities and leadership proof | Supplied responsibilities and skills |
| Project evidence | Existing `projects` content, reordered and selectively reframed |
| Contact form status | Existing `ContactForm` state |

### Key invariants

1. The page has exactly one level one heading.
2. Content remains readable when JavaScript motion is unavailable.
3. Decorative layers do not intercept pointer events or enter the accessibility tree.
4. Animation does not flash more than three times per second.
5. No NDA client company appears in rendered copy, metadata, tests, or generated assets.
6. Every visible career claim traces to the supplied history or existing project data.
7. Existing analytics and form failures remain non blocking for page rendering.

### Security model

The portfolio remains public. No authentication or authorization is added. Contact inputs continue to be validated before submission. The form must not expose new secrets or log message contents. Existing external links retain safe target and relationship attributes.

### Critical test scenarios

1. Main path: a visitor sees the senior AI identity, follows the career progression, reviews AI capabilities and projects, then submits the contact form, verifying **AC 1**, **AC 2**, **AC 4**, **AC 6**, and **AC 11**.
2. Content integrity: rendered copy contains the approved public employers and dates, includes leadership evidence, and contains none of the NDA client names, verifying **AC 2**, **AC 3**, and **AC 5**.
3. Visual originality: the rendered page uses the approved palette, typography, section order, and portrait free composition without copied game assets or marks, verifying **AC 7**, **AC 8**, **AC 9**, and **AC 10**.
4. Responsive path: the page reflows without horizontal page scrolling at 320 pixels and remains navigable by keyboard, verifying **AC 13**.
5. Motion path: reduced motion disables decorative animation while leaving all content visible, verifying **AC 13**.
6. Regression path: analytics calls, résumé link, metadata, form validation, error handling, automated tests, lint checks, and production build remain operational, verifying **AC 12** and **AC 14**.

## Build plan

The project has no recorded delivery approach. Use end to end slices so each phase leaves a coherent page and keeps rollback simple.

1. Rewrite the typed site content, profile positioning, career chapters, capabilities, leadership proof, skills order, metadata copy, and content tests, satisfying **AC 1**, **AC 2**, **AC 3**, **AC 4**, **AC 5**, **AC 6**, **AC 8**, and **AC 12**.
2. Replace the design tokens, typography, canvas treatment, focus styles, and reduced motion rules, then validate contrast and small screen reflow, satisfying **AC 7**, **AC 8**, **AC 10**, and **AC 13**.
3. Recompose the application shell and navigation into the approved seven section journey, satisfying **AC 9**, **AC 10**, and **AC 12**.
4. Build the hero and career evolution as the first complete narrative slice, including responsive layout and analytics, satisfying **AC 1**, **AC 2**, **AC 3**, **AC 7**, and **AC 13**.
5. Build AI capabilities, selected systems, leadership proof, and the refocused technical stack, satisfying **AC 4**, **AC 5**, **AC 6**, **AC 7**, and **AC 9**.
6. Restyle the contact area as a secure transmission panel without changing its submission contract, satisfying **AC 11**, **AC 12**, and **AC 13**.
7. Update SEO metadata, structured data, social description, and non script fallback to the senior AI positioning, satisfying **AC 1**, **AC 12**, and **AC 14**.
8. Extend component and content tests, run TypeScript, tests, lint, and production build, then render desktop and mobile views for visual and accessibility review, satisfying **AC 13** and **AC 14**.

## Consequences

**Positive**

1. The site communicates a precise senior AI market position.
2. The career story connects backend depth, product delivery, AI systems, and leadership instead of presenting disconnected jobs.
3. The visual identity becomes memorable while the proven application infrastructure remains intact.

**Negative and tradeoffs**

1. A dark atmospheric interface requires stricter contrast testing than the current flat design.
2. Decorative effects add CSS and review cost.
3. Removing the portrait makes typography and composition responsible for all first impression personality.

**Neutral**

1. The redesign replaces most current section markup but does not require a data migration or new service.
2. Existing project images remain unless a later review finds that new art direction is necessary.

## Follow up

1. Confirm the public wording for NetOps responsibilities during final copy review.
2. Regenerate the Open Graph image after the page design is approved visually.

## Migration plan

**Strategy**: Direct replacement in one feature branch, with no data migration needed.

**Phases**

1. Land content and design tokens while preserving current component contracts.
2. Replace sections in page order and verify each end to end slice.
3. Update metadata and generated visual assets after the interface stabilizes.

**Rollback**: Revert the redesign commit or restore individual prior components from version control. Contact and analytics contracts remain unchanged, so no external rollback is required.

**Risks**: Dense visual effects could reduce readability or performance. Copy could overstate seniority if it drifts beyond the supplied history. Both risks are controlled through contrast checks, reduced motion behavior, source based copy review, and visual verification.
