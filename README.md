# AI Governance Review Studio

> **React + TypeScript portfolio project** demonstrating model release gates, policy-sensitive approvals, red-team finding review, evaluation drift visibility, and operator-grade AI governance design.

**Recruiter takeaway:** *"This person understands that AI governance is a release-management and risk-decision system, not just a prompt playground."*

---

## Project Overview

| Attribute | Detail |
|---|---|
| **Frontend Stack** | React 19 + Vite + TypeScript |
| **Domain** | AI governance, release approvals, evaluation drift, model risk |
| **Audience** | AI governance teams, legal, policy, security, product leadership |
| **Signal Areas** | Approval gates · policy pass rate · drift risk · red-team findings · fallback policy |
| **Portfolio Role** | AI governance control-plane frontend |
| **Validation** | Vitest + Testing Library |

---

## Executive Summary

AI Governance Review Studio is a recruiter-ready internal product surface for teams deciding whether AI workflows are safe, approved, and ready to ship. It turns governance from scattered documents and review meetings into an operator-grade release workspace.

The project is designed to show product sense around model policy, evaluation quality, legal review, red-team findings, and executive release visibility.

---

## Business Problem

Teams deploying AI workflows often have no single surface for:

- tracking which prompts and models are actually release-ready
- seeing where legal or policy review is blocking progress
- monitoring evaluation drift before customer-facing rollout
- converting red-team and guardrail findings into concrete release decisions

Without that structure, AI governance turns reactive and fragile.

---

## Solution

This studio converts governance into a readable operating system for:

- release queue triage
- policy approval visibility
- drift and evaluation monitoring
- incident and finding review
- fallback-model and risk-band clarity

---

## Architecture

```text
Governance datasets and release policy signals
    |
    v
Static TypeScript review model
    |
    v
React control-plane shell
    |
    +--> readiness metrics
    +--> approval queue
    +--> release matrix
    +--> evaluation and drift charts
    +--> incident review panel
```

### Governance Workflow

```mermaid
flowchart LR
  A["Prompt or Model Change"] --> B["Evaluation Pack"]
  B --> C["Policy Review"]
  C --> D["Legal / Security Sign-off"]
  D --> E["Release Gate"]
  E --> F["Production Rollout"]
  B -. drift or failure .-> G["Remediation Loop"]
  C -. exception .-> H["Executive Escalation"]
```

---

## Screenshots

### Hero Capture

![AI Governance Review Studio hero](screenshots/01-hero.png)

### Evaluation and Review Pressure

![Evaluation and review pressure](screenshots/02-evaluations.png)

### Release Queue and Findings

![Release queue and findings](screenshots/03-review-queue.png)

### Validation Proof

![Validation proof](screenshots/04-proof.png)

---

## Tech Stack

[![React](https://img.shields.io/badge/React-19-111827?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=111827)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-5B21B6?style=for-the-badge&logo=vite&logoColor=FACC15&labelColor=111827)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-2563EB?style=for-the-badge&logo=typescript&logoColor=white&labelColor=111827)](https://www.typescriptlang.org/)
[![CSS](https://img.shields.io/badge/CSS-Release%20Control%20UI-7DD3FC?style=for-the-badge&logo=css&logoColor=111827&labelColor=111827)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-A855F7?style=for-the-badge&logo=vitest&logoColor=white&labelColor=111827)](https://vitest.dev/)
[![License](https://img.shields.io/badge/License-MIT-84CC16?style=for-the-badge&logo=opensourceinitiative&logoColor=white&labelColor=111827)](https://opensource.org/license/mit)

---

## Key Design Decisions

| Decision | Rationale |
|---|---|
| **Release-board framing** | Makes the project feel like a real governance product rather than a generic AI console |
| **Evaluation + policy pairing** | Shows that quality metrics alone are not enough for release decisions |
| **Queue and finding emphasis** | Keeps the interface rooted in action and operational accountability |
| **Distinct governance palette** | Separates the project from the broader AI ops and revenue-oriented work |
| **Mermaid workflow documentation** | Makes the release lifecycle legible in GitHub itself |

---

## Local Setup

```bash
npm install
npm run dev
```

---

## Validation

```bash
npm test
npm run build
```

---

## What This Demonstrates

- AI governance workflow design
- approval and release-gate product thinking
- evaluation drift visibility
- policy-sensitive internal-tool UX
- modern frontend execution with a premium control-plane feel

---

## Future Enhancements

- role-based reviewer views
- evidence attachments for legal and security sign-off
- case-study badge links to `mizcausevic.com`
- model-comparison drilldowns for latency, cost, and policy variance

---

## Portfolio Links

- [Kinetic Gain](https://kineticgain.com/)
- [Skills / Portfolio](https://mizcausevic.com/skills/)
- [LinkedIn](https://www.linkedin.com/in/mirzacausevic)
- [Medium](https://medium.com/@mizcausevic)
- [GitHub](https://github.com/mizcausevic-dev)
