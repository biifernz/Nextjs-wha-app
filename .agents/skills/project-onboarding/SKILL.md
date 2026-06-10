---
name: project-onboarding
description : use when a new developer joins the project, to help them understand the codebase and get up to speed quickly. Triggers on "โปรเจ็กต์ตั้งค่าอย่างไร","โปรเจ็กต์นี้ใช้เทคโนโลยีอะไร","โครงสร้างไฟล์ของโปรเจ็กต์เป็นอย่างไร","มี API อะไรบ้างและใช้งานยังไง","มีคำแนะนำในการพัฒนาเพิ่มเติมไหม". or any orientation-related questions.
compatibility : use Node.js 22+
license : MIT
metadata : {
  "author": "Benyapas",
  "created_at": "2026-06-01T00:00:00Z",
  "updated_at": "2026-06-01T00:00:00Z",
  "version": "1.0.0"
}
---

## First-Time Setup Guide for New Developers

```bash
#1. Install Deps
npm install

#2. Copy env
cp .env.example .env.local

#3. Pull DB Schema (Prisma ORM )
npx prisma db pull

#4. Generate Prisma Client
npx prisma generate

#5. Check lint
npm run lint
```
## Gotchas
- Remember to run `npx prisma generate` after pulling the DB schema to update the Prisma Client.
- ต้องเปิด Docker Desktop และรัน container ของฐานข้อมูลก่อนถึงจะเชื่อมต่อได้

## Output
- ถ้าถามการ Setup ให้ตอบเป็นรูปแบบของตารางและอ่านงง่ายๆ พร้อมคำอธิบายสั้นๆ ว่าทำไมต้องทำแต่ละขั้นตอน
}