# Roadmap Learning Quality Audit

**Scope:** Source-level review of the 11 published roadmap pages and their curriculum data on the `main` branch.  
**Date:** 2026-12-09  
**Status:** Audit in progress — verified observations and next content-improvement priorities. This is not a claim that every lesson has been manually read or browser-tested.

## Review criteria

1. Does the sequence introduce the subject before relying on it?
2. Are prerequisites explicit, correct, and understandable?
3. Does a lesson explain what the concept is, why it matters, and how it works?
4. Does it include a worked example or realistic scenario?
5. Does practice ask the learner to apply the concept rather than only recall a definition?
6. Are projects specific enough to produce a verifiable result?
7. Are resources named, relevant, and directly useful?
8. Does the roadmap distinguish essential learning from optional or advanced material?

## Cross-roadmap findings

### Strong patterns worth preserving

- **Redis:** The curriculum data has 8 levels and 24 topics. Topic records include an explanation, command example, backend scenario, expected result, and a practice prompt with guidance. The README provides a local Docker workflow and a runnable FastAPI cache example.
- **Git & GitHub:** Lessons consistently use Overview, Mental Model, How It Works, Under the Hood, Commands, a real-world engineering example, Common Mistakes, and a Practice Exercise. This is a strong teaching pattern for technical concepts.
- **DSA:** The curriculum contains 141 topics (51 beginner, 71 intermediate, 19 advanced) and explicit prerequisite references. A source-level integrity check found no prerequisite IDs pointing to missing topics. Preserve this graph and the separate lesson modules.
- **HTTP:** The roadmap has a broad 17-part progression and names standards and learning references such as RFCs, MDN, IANA, and OWASP. Its content model distinguishes protocol rules, conventions, and implementation-specific behavior. Keep that distinction.
- **Backend Engineer:** The roadmap progresses from programming and computer systems through backend development, databases, security, testing, infrastructure, architecture, observability, and senior engineering. Its project list includes practical backend systems.
- **SQL, PostgreSQL, and FastAPI:** These use structured topic data, level-specific projects, practice prompts, and a final capability checklist. Improve the content in place rather than replacing their renderers.

### Confirmed content-quality gaps

#### 1. AI Engineer — high priority

The page has a useful beginner-to-production phase sequence: AI introduction, software foundations, mathematics/data, machine learning, deep learning/LLMs, LLM applications, RAG, agents, evaluation/safety, production, and advanced topics.

However, the resource renderer has a generic fallback for topics without a custom resource entry:
- The video becomes a YouTube search query rather than a selected video.
- The guide falls back to one phase-level document, so different topics in the same phase can receive the same broad reference.
- The build task becomes a generated topic mini-exercise with a generic objective.
- Topic detail also has a generic fallback explanation/objectives/exercises when a topic-specific entry is missing.

The presence of three resource cards therefore does not guarantee three curated resources. Audit topic-by-topic coverage, replace search-result links with selected videos, link the exact documentation page, and write a specific build task with a measurable outcome. Keep the beginner AI introduction and machine-learning foundations.

#### 2. Redis — medium priority

Individual topics are practical and project steps are mostly specific. However, all eight level projects reuse the same generic project brief and outcome wording, even though their step lists differ. Replace the repeated brief/outcome with a project-specific problem statement, acceptance criteria, and deliverable for each level.

The Redis README is useful and includes safe localhost binding. Preserve it.

#### 3. DSA — targeted prerequisite review

The curriculum has 141 topics and no missing prerequisite IDs in the source-level integrity check. The next pass should check whether each prerequisite is pedagogically necessary, whether the learner sees it before the dependent lesson, and whether advanced material is clearly marked as optional for a practical interview/engineering path. Do not add more topics just to increase the count.

#### 4. Backend Engineer — scope and pathway clarity

The roadmap spans 12 stages and includes a substantial senior/advanced tail. Make the practical core path clear: what a beginner should complete to build and deploy a dependable backend, and what is advanced specialization. Keep AI-era engineering topics as an adjacent extension rather than implying AI infrastructure is a prerequisite for ordinary backend competence. Check lesson-level prerequisites and project acceptance criteria before changing topic order.

## Roadmap-by-roadmap review queue

| Roadmap | Source-level observation | Next content pass |
|---|---|---|
| AI Engineer | 11 phases; generic fallbacks can produce search links and broad phase-level docs | Audit every topic's custom explanation, named video, exact guide, and specific project |
| Backend Engineer | 12 stages covering foundations through senior engineering; many project checkpoints | Clarify core vs advanced/adjacent tracks; validate prerequisites and project deliverables |
| FastAPI | 7 levels with topic challenges, level projects, and final milestone | Check each topic for an accurate explanation, runnable example, testing task, and version-aware references |
| Auth & Authorization | 6 phases from identity/password/session foundations through OAuth/OIDC, browser/distributed identity, and IAM architecture | Verify the beginner sequence and explain authentication, authorization, sessions, tokens, OAuth, and OIDC with practical examples |
| SQL | 5 levels from fundamentals through real-world SQL and analytics; structured topics/projects | Check query examples for increasing complexity, sample-schema continuity, expected results, and realistic exercises |
| PostgreSQL | 5 levels from fundamentals through indexing, transactions, administration, internals, and production | Verify SQL prerequisites, explain PostgreSQL-specific behavior separately from general SQL, and make labs reproducible |
| Redis | 8 levels / 24 topics; explanation, commands, scenario, expected result, practice | Replace repeated generic project briefs/outcomes with specific acceptance criteria |
| HTTP | 17 subject areas with standards-oriented references and a rule/convention/implementation distinction | Check prerequisites and avoid overwhelming beginners with RFC detail before the basic request/response model |
| Protocols | 7 groups spanning foundations, link/network/transport/application, security/time, and messaging/infrastructure | Ensure each lesson identifies its layer, purpose, message flow, common use, and relationship to adjacent protocols |
| DSA | 141 topics, beginner/intermediate/advanced labels, explicit prerequisites; no missing prerequisite IDs found | Review prerequisite quality and lesson practice depth; mark optional advanced topics clearly |
| Git & GitHub | Consistent lesson structure with mental models, commands, mistakes, examples, and exercises | Preserve this structure; check advanced lessons and troubleshooting scenarios for safe, reproducible practice |

## Recommended improvement order

1. **AI Engineer resources and lesson fallbacks** — replace generated search/fallback content with verified topic-specific resources and exercises.
2. **Redis level projects** — make each project brief and completion criteria unique and testable.
3. **FastAPI, SQL, and PostgreSQL lesson pass** — verify examples, expected outputs, tests, and prerequisites.
4. **Auth and Protocols concept pass** — strengthen beginner mental models and distinguish similar concepts.
5. **Backend pathway clarity** — make the core job-ready path and optional senior/AI extensions explicit.
6. **HTTP and DSA progression pass** — validate prerequisite order and distinguish essential from advanced depth.
7. **Git & GitHub final content pass** — preserve the strong teaching structure and fill any gaps found in advanced scenarios.

## Non-goals

- Do not redesign or replace the connected-road map, its nodes, branches, lines, or geometry.
- Do not rewrite every lesson into one identical template.
- Do not add topics merely to make a roadmap longer.
- Do not replace useful existing material with generic AI-generated prose.
- Do not claim browser QA from source inspection. Mobile rendering, drawer interactions, progress persistence, and actual external resource destinations still need browser verification.

## Evidence and limitations

This audit is based on source files and curriculum data read from the repository's `main` branch. It includes targeted structural checks (including DSA prerequisite-ID integrity), not a full manual reading of every lesson or live verification of every external link. The next implementation PR should address one bounded, evidence-backed group of gaps at a time and include a browser QA checklist.
