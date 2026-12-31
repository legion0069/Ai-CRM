# Ai-CRM

[![Daily Automation](https://img.shields.io/badge/Daily%20Schedule-11%3A30%20AM%20IST-brightgreen?style=for-the-badge&logo=githubactions)](https://github.com/legion0069/Ai-CRM/actions)
[![Roadmap](https://img.shields.io/badge/Roadmap-30%20Days%20Autonomous-blue?style=for-the-badge&logo=target)](https://legion0069.github.io/Automation/)
[![Commits Per Day](https://img.shields.io/badge/Commits-6%2Fday-purple?style=for-the-badge&logo=git)](https://github.com/legion0069/Ai-CRM/actions)
[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-Automation-orange?style=for-the-badge&logo=github)](https://legion0069.github.io/Automation/)

> **Autonomous AI-Powered CRM Platform**: Contact & account management, sales pipeline stage workflows, AI lead scoring, predictive deal win probability, email/transcript NLP parsing, sentiment & intent detection, automated outreach drafting, churn monitoring, revenue forecasting, and conversational CRM analytics.

---

## Core Architecture

```mermaid
flowchart TD
    A["Lead & Omnichannel Ingestion\n(Forms, CSV, Webhooks, Email/Calls)"] --> B["CRM Core Store\n(Contacts, Accounts, Deals, Activities)"]
    B --> C["AI Intelligence Layer\n(Lead Scoring, Sentiment, Win Probability)"]
    C --> D["Automation & Copilot\n(Next-Best Actions, Drafts, Triggers)"]
    D --> E["Pipeline UI, REST API & Analytics"]
```

---

## Daily Automation Schedule (GitHub Actions)

Runs automatically using GitHub Actions' built-in `schedule` trigger on `main` (no external cron service required):

- **Schedule**: **Daily at 11:30 AM IST (`0 6 * * *` UTC)**
- **Workflow**: [`.github/workflows/daily-streak.yml`](.github/workflows/daily-streak.yml)
- **Manual Trigger**: Available anytime via **Actions → Ai CRM Daily Streak → Run workflow**
- **Commits per Day**: `6` (across domain logic, controllers, validation/schema, utilities, tests, and milestone docs)

---

## 30-Day Autonomous Development Roadmap

- [x] **Day 1**: Project Setup, Architecture & CRM Domain Schemas
- [x] **Day 2**: Contact & Account Management Repository (CRUD & Deduplication)
- [x] **Day 3**: Lead Capture Pipeline & Multi-Source Ingestion Engine
- [ ] **Day 4**: Deal & Sales Pipeline Stage State Machine
- [ ] **Day 5**: Interaction Timeline & Omnichannel Activity Logger
- [ ] **Day 6**: Data Enrichment & Company Firmographic Resolver
- [ ] **Day 7**: AI Lead Scoring Engine (Engagement & Fit Signals)
- [ ] **Day 8**: Predictive Deal Closing Probability & Win/Loss Estimator
- [ ] **Day 9**: Natural Language Email & Call Transcript Parser
- [ ] **Day 10**: Sentiment Analysis & Buying-Intent Detector
- [ ] **Day 11**: AI Next-Best-Action & Follow-Up Recommendation Engine
- [ ] **Day 12**: Automated Personalized Email Draft Generator
- [ ] **Day 13**: Smart Conversation Summarizer & Action-Item Extractor
- [ ] **Day 14**: Customer Segmentation & Dynamic Cohort Builder
- [ ] **Day 15**: Churn Risk Prediction & Health Score Monitor
- [ ] **Day 16**: Revenue Forecasting & Quota Attainment Engine
- [ ] **Day 17**: Task Automation & No-Code Workflow Trigger Rules
- [ ] **Day 18**: Calendar Sync, Meeting Scheduler & Smart Reminders
- [ ] **Day 19**: AI Chat Assistant (Ask Your CRM Natural Language Query)
- [ ] **Day 20**: Duplicate Detection & Entity Resolution Engine
- [ ] **Day 21**: Role-Based Access Control (RBAC), Audit Logs & Security Layer
- [ ] **Day 22**: CRM REST API Layer & Webhook Event Dispatcher
- [ ] **Day 23**: External Integrations Adapter (Email, Slack & CSV/JSON Sync)
- [ ] **Day 24**: Interactive Web UI: Pipeline Kanban Board & Deal Inspector
- [ ] **Day 25**: Interactive Web UI: Contact 360 View & Activity Timeline
- [ ] **Day 26**: Interactive Web UI: AI Insights Panel & Lead Score Visualizer
- [ ] **Day 27**: Executive Analytics Dashboard: Funnel Velocity & Rep Performance
- [ ] **Day 28**: End-to-End Integration Testing & High-Volume Load Benchmarks
- [ ] **Day 29**: GDPR Privacy Controls, Encryption & Caching Optimization
- [ ] **Day 30**: Production Packaging, Documentation & v1.0.0 Release
