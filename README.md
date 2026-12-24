# Mridul Portfolio

A clean editorial-tech portfolio starter built around your actual profile.

## Files
- `index.html`
- `styles.css`
- `script.js`

## Before publishing
Replace the four placeholder links in the Contact section:
- Email
- LinkedIn
- GitHub
- Résumé

Also replace the "coming soon" case-study links with real project pages or GitHub/demo links.

## Run locally
Just open `index.html` in your browser.

For deployment, this is a static site and works well on Netlify, GitHub Pages, or Vercel.


## V3 updates
- More visible scroll-triggered transitions throughout the page
- Staggered reveals for headings, project text, project visuals, experience and contact
- AgentShield now includes: Razorpay AI Buildathon — Shortlisted for Demo Round (2026)


## V4 changes
- Added Techfest, IIT Bombay — 30th Edition, Campus Ambassador under Experience.
- Reworked scroll motion into a chapter-based narrative rather than simple fade-ins.
- Hero/profile now morphs subtly as the user scrolls into a personal-intro chapter.
- Projects enter as editorial panels from alternating directions.
- Experience rows draw in like a timeline.
- Added a small active chapter indicator for Intro / About Me / Work / Experience / About / Contact.


## V5 fix
- Removed the large blank-looking transition problem.
- Headings are no longer clip-hidden; scroll animations are fail-safe.
- Intro/About transition is shorter and denser.
- Chapter label is based on the actual section at screen center.
- Project badges no longer get clipped.
- Project/experience/About transitions remain visible and directional.


## V6 changes
- Removed Distributed CPU LLM Inference from Selected Work.
- Added a dedicated Research Internship section for the May–July 2026 LLM Research Internship.
- Replaced the generic terminal mockup with a visual research pipeline that explains the 4-node Ray setup, tested models and evaluation dimensions.
- Expanded internship responsibilities using resume-backed details: Linux/SSL/multi-node setup, Ray deployment, model benchmarking, worker configuration testing, Wikipedia fine-tuning experiments, documentation and team coordination.
- Experience section now focuses on leadership/involvement only.


## V7 bug fixes
- Fixed the Research Internship content staying invisible after its heading.
- Every `.story-reveal` item is now registered with the scroll observer.
- Added a continuous viewport fail-safe so late-scrolled content cannot remain hidden.
- Fixed the AgentShield “EXPLAINABLE · ADAPTIVE · HUMAN-AWARE” caption overlapping ALLOW / STEP_UP / BLOCK.
- Tightened spacing at the start of the internship section.
