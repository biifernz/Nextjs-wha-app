---
name: deploy-docker-production
description : use when a new developer joins the project, to help them understand the codebase and get up to speed quickly. Triggers on "โปรเจ็กต์ตั้งค่าอย่างไร","โปรเจ็กต์นี้ใช้เทคโนโลยีอะไร","โครงสร้างไฟล์ของโปรเจ็กต์เป็นอย่างไร","มี API อะไรบ้างและใช้งานยังไง","มีคำแนะนำในการพัฒนาเพิ่มเติมไหม". or any orientation-related questions.
compatibility : use Node.js 22+
license : MIT
metadata : {
  "author": "Benyapas",
  "created_at": "2026-06-11T00:00:00Z",
  "updated_at": "2026-06-11T00:00:00Z",
  "version": "1.0.0"
}
---
# Docker Build & Deploy Skill - Next.js Application

## Objective

Build และ Deploy Next.js Application ด้วย Docker โดยป้องกันการใช้ Version ซ้ำ และสามารถ Rollback ได้ง่าย

## Step 1: ตรวจสอบ Docker Image Version ก่อน Build

ตรวจสอบว่า Image Version ที่ต้องการสร้างมีอยู่แล้วหรือไม่

```bash
docker images | grep nextjs-wha-app
```

หรือ

```bash
docker image inspect nextjs-wha-app:1.0.0 >/dev/null 2>&1
```

### Validation Rule

หากพบว่า Image Version มีอยู่แล้ว

```bash
docker image inspect nextjs-wha-app:1.0.0 >/dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "ERROR: Image version 1.0.0 already exists"
    exit 1
fi
```

ต้องแจ้งให้ผู้ใช้งานเปลี่ยน Version ก่อนดำเนินการ Build

ตัวอย่าง

* มีอยู่แล้ว → หยุดทำงาน
* ไม่มี → Build ต่อได้

---

## Step 2: Build Docker Image

```bash
docker build \
  -t nextjs-wha-app:1.0.0 \
  .
```

ตรวจสอบผลลัพธ์

```bash
docker images nextjs-wha-app
```

---

## Step 3: Backup Current Running Container Information

ตรวจสอบ Container ปัจจุบัน

```bash
docker ps -a | grep my-nextjs-wha-app
```

บันทึกข้อมูล Image Version ที่กำลังใช้งาน

```bash
docker inspect my-nextjs-wha-app \
  --format='{{.Config.Image}}'
```

---

## Step 4: Stop Existing Container

```bash
docker stop my-nextjs-wha-app
```

---

## Step 5: Remove Existing Container

```bash
docker rm my-nextjs-wha-app
```

---

## Step 6: Deploy New Version

```bash
docker run \
  --restart=always \
  -d \
  --name my-nextjs-wha-app \
  --env-file .env.production \
  -p 4000:3000 \
  nextjs-wha-app:1.0.0
```

---

## Step 7: Verify Deployment

ตรวจสอบ Container

```bash
docker ps
```

ตรวจสอบ Log

```bash
docker logs -f my-nextjs-wha-app
```

ตรวจสอบ Health

```bash
curl http://localhost:4000
```

---

## Rollback Procedure

หากพบปัญหา

```bash
docker stop my-nextjs-wha-app
docker rm my-nextjs-wha-app
```

Deploy Version ก่อนหน้า

```bash
docker run \
  --restart=always \
  -d \
  --name my-nextjs-wha-app \
  --env-file .env.production \
  -p 4000:3000 \
  nextjs-wha-app:<previous-version>
```

---

## Versioning Standard

ใช้ Semantic Versioning

```text
Major.Minor.Patch

1.0.0
1.0.1
1.0.2
1.1.0
2.0.0
```

### Rules

* Bug Fix → Patch (+0.0.1)
* New Feature → Minor (+0.1.0)
* Breaking Change → Major (+1.0.0)

ห้ามใช้ latest สำหรับ Production Deployment
ต้องระบุ Version ชัดเจนทุกครั้ง
