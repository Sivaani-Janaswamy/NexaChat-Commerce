# NexaChat Database Design (SSOT)

This document serves as the Single Source of Truth (SSOT) for the NexaChat database schema. It includes the current schema (from Prisma) and outlines future tables and fields required for planned features (admin analytics, campaign management, omnichannel messaging, etc.).

---

## 1. Current Database Schema (Prisma)

### User
- id: String @id @default(uuid())
- name: String
- phone: String @unique
- email: String? @unique
- preferences: Json?
- persona: String?
- messageCount: Int @default(0)
- carts: Cart[]
- messageLogs: MessageLog[]
- gamification: GamificationState?
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

### Product
- id: String @id @default(uuid())
- name: String
- description: String
- price: Float
- category: String
- imageUrl: String?
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

### Cart
- id: String @id @default(uuid())
- customerId: String
- customer: User @relation(fields: [customerId], references: [id])
- status: String @default("ACTIVE") // "ACTIVE" | "ABANDONED" | "COMPLETED"
- items: Json // [{ productId, quantity }]
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

### MessageLog
- id: String @id @default(uuid())
- customerId: String
- customer: User @relation(fields: [customerId], references: [id])
- direction: String // "INBOUND" | "OUTBOUND"
- channel: String // "WHATSAPP" | "SMS" | "INSTAGRAM" | "EMAIL"
- content: String
- intent: String?
- createdAt: DateTime @default(now())

### GamificationState
- id: String @id @default(uuid())
- customerId: String @unique
- customer: User @relation(fields: [customerId], references: [id])
- points: Int @default(0)
- activeQuest: String?
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

---

## 2. Future Schema Additions (Planned)

### Campaign
- id: String @id @default(uuid())
- name: String
- description: String?
- channel: String // Enum: "WHATSAPP", "SMS", "INSTAGRAM", "EMAIL"
- messageTemplate: String
- scheduledAt: DateTime?
- createdBy: String // Admin user id
- createdAt: DateTime @default(now())
- updatedAt: DateTime @updatedAt

### CampaignRecipient
- id: String @id @default(uuid())
- campaignId: String
- userId: String
- status: String // "PENDING", "SENT", "DELIVERED", "OPENED", "CLICKED", "CONVERTED"
- sentAt: DateTime?
- openedAt: DateTime?
- clickedAt: DateTime?
- convertedAt: DateTime?

### UserPreference
- id: String @id @default(uuid())
- userId: String @unique
- preferredChannels: String[] // e.g., ["WHATSAPP", "EMAIL"]
- messageFrequency: Int // max messages per week
- doNotDisturb: Boolean @default(false)

### FAQLog
- id: String @id @default(uuid())
- userId: String
- question: String
- answer: String?
- resolved: Boolean @default(false)
- createdAt: DateTime @default(now())

### Feedback
- id: String @id @default(uuid())
- userId: String
- type: String // "PRODUCT_REQUEST", "GENERAL", etc.
- content: String
- status: String // "NEW", "REVIEWED", "ACTIONED"
- createdAt: DateTime @default(now())

---

## 3. Notes & Guidelines
- All enums (status, channel, etc.) should be defined in Prisma for type safety.
- Use relation fields for all foreign keys.
- For extensibility, keep JSON fields for flexible user preferences, but document their structure here.
- Contributors should update this file and the Prisma schema together for any DB changes.

---

## 4. To Do
- [ ] Implement new tables in `prisma/schema.prisma` as features are built.
- [ ] Add migrations and update documentation as needed.

---

This file is the SSOT for NexaChat DB design. Keep it up to date!
