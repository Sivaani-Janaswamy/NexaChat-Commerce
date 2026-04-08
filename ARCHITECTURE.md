# NexaChat Architecture Plan

## Project Topic
**Revolutionising Ecommerce Engagement Through Smart Business Messaging**

> Strategies to enhance user engagement, increase conversion rates, and retain more customers in ecommerce using personalized, omnichannel, AI-powered business messaging.

---

## 1. High-Level Architecture Overview

- **Frontend:**
  - Next.js (React, TypeScript, App Router)
  - Modular UI components (Storefront, Admin Dashboard, Chatbot Widget)
  - Tailwind CSS for rapid, consistent styling

- **Backend:**
  - Next.js API routes / server actions
  - Prisma ORM for DB access
  - AI/LLM Service Layer (centralized, swappable)
  - Business logic modularized by domain (cart, user, analytics, messaging)

- **Database:**
  - SQLite (dev) / PostgreSQL (prod-ready)
  - Normalized schema (User, Product, Cart, CartItem, MessageLog, Gamification, Campaign, Feedback, etc.)
  - Enums for type safety (CartStatus, MessageDirection, MessageChannel)

- **Messaging Integrations:**
  - Pluggable adapters for WhatsApp, SMS, Instagram DM, Email, etc.
  - Centralized message dispatch and logging

- **AI/LLM Integration:**
  - Centralized service for prompt templates and LLM calls
  - Supports OpenAI, Gemini, Azure, etc.
  - All prompts and expected I/O documented

---

## 2. Key Architectural Principles

- **Personalization at Scale:**
  - Track user actions, preferences, and persona
  - Use AI to tailor tone, timing, and content of every message

- **Omnichannel Messaging:**
  - Deliver messages via user’s preferred channel
  - Unified message log and analytics across all channels

- **Smart Triggers & Automation:**
  - Behavior-based triggers (abandoned cart, low stock, wishlist, etc.)
  - Automated FAQ and support via conversational AI
  - Frequency capping and fatigue prevention logic

- **Gamification & Engagement:**
  - Points, badges, and quests for user actions
  - Dynamic incentives in messaging (e.g., scratch-off, mystery rewards)

- **Admin Analytics & Campaigns:**
  - Real-time dashboard for message delivery, open, conversion, and fatigue rates
  - Campaign manager for targeted, scheduled, and A/B tested campaigns

- **AI/Contributor Friendliness:**
  - Modular, well-documented codebase
  - Centralized types, enums, and prompt templates
  - SSOT for DB schema and architecture docs
  - Clear extension points for new channels, triggers, and AI models

---

## 3. Technology Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Next.js API/server actions, Prisma ORM
- **Database:** SQLite (dev), PostgreSQL (prod)
- **AI/LLM:** Google Gemini, OpenAI, Azure (centralized service)
- **Messaging APIs:** Twilio, WhatsApp Business API, Instagram Graph API, SMTP/email
- **Testing:** Jest, React Testing Library
- **DevOps:** Vercel/Netlify (deploy), GitHub Actions (CI/CD)

---

## 4. Implementation Plan (3-Day Sprint)

**Day 1: Data & Backend**
- Finalize DB schema (see DATABASE_DESIGN_SSOT.md)
- Implement modular backend logic (cart, user, messaging, analytics)
- Integrate AI/LLM service and prompt templates

**Day 2: Frontend & Admin**
- Build admin dashboard (analytics, campaign manager)
- Implement chatbot widget and storefront triggers
- Connect messaging APIs (mock or real)

**Day 3: Smart Messaging & Polish**
- Implement behavior-based triggers and fatigue logic
- Add gamification and dynamic incentives
- Test, document, and polish for demo

---

## 5. Database Design (SSOT)
- See `DATABASE_DESIGN_SSOT.md` for full schema, enums, and future tables
- All contributors must update SSOT and Prisma schema together

---

## 6. AI & Prompt Engineering
- All LLM prompts are in `src/app/actions/llmPrompts.ts` with input/output docs
- Centralized AI service for easy swapping/upgrading
- Contributors should document new prompts and expected responses

---

## 7. Extension & Scaling
- Add new channels by implementing a new adapter and updating enums
- Add new triggers or campaigns by extending backend modules
- Swap/upgrade AI models by updating the centralized service
- Move to PostgreSQL for production scaling

---

## 8. Contributor Guidelines
- Keep code modular and well-documented
- Update architecture and DB docs with every major change
- Use enums and types for all domain logic
- Write tests for new features and logic

---

## 9. Diagram

```
[User] <-> [Next.js Frontend] <-> [API/Server Actions] <-> [Prisma ORM] <-> [Database]
                                         |
                                         v
                                [AI/LLM Service Layer]
                                         |
                                         v
                              [Messaging Integrations]
```

---

This architecture is designed for rapid hackathon delivery, AI extensibility, and long-term scalability. All contributors and AI agents should follow this as the SSOT for NexaChat.
