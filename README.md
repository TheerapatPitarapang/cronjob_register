
# major-cronjob

บริการ Cronjob (NestJS) ขนาดเล็กสำหรับรันงานตามเวลาที่กำหนด (email, sms, task scheduler)

## สรุป

โปรเจกต์นี้เป็นแอปพลิเคชัน Node.js ที่สร้างด้วย `NestJS` (v11) สำหรับรัน cron jobs และบริการที่เกี่ยวข้อง (เช่น ส่งเมล, ส่ง SMS, บันทึกข้อมูลลงฐานข้อมูล) โดยมีการตั้งค่าให้ build เป็น `dist` และรองรับการรันด้วย `pm2` ผ่าน `ecosystem.config.js`.

## ความต้องการเบื้องต้น

- **Node.js**: แนะนำ Node 18+ หรือใหม่กว่า
- **npm**: มาใน Node
- **MySQL** (หรือฐานข้อมูลตาม `typeorm` ที่ตั้งค่า)

## ไฟล์ตัวอย่าง environment

คัดลอกไฟล์ตัวอย่างและแก้ค่าตามสภาพแวดล้อมของคุณ:

```
cp .env_example .env
```

หรือบน Windows PowerShell:

```
Copy-Item .env_example .env
```

กรอกค่าตัวแปรเช่น `DB_HOST`, `DB_USERNAME`, `DB_PASSWORD`, `MAIL_EMAIL`, `SMS_*` ฯลฯ

## ติดตั้งและรัน (เครื่องพัฒนา)

1. ติดตั้ง dependencies

```
npm install
```

2. รันในโหมดพัฒนา (watch)

```
npm run start:dev
```

3. คำสั่งอื่นที่ใช้บ่อย

- สร้างไฟล์ผลิตภัณฑ์ (build): `npm run build`
- รันในโหมดผลิตภัณฑ์ (หลัง build): `npm run start:prod` หรือ `node dist/main`
- ฟอร์แมตโค้ดด้วย Prettier: `npm run format`
- ตรวจสอบด้วย ESLint: `npm run lint`
- รันเทส: `npm run test` / `npm run test:e2e`

## รันด้วย PM2 (production)

โปรเจกต์มาพร้อม `ecosystem.config.js` เพื่อใช้กับ `pm2`:

```
npm run build_pm2_start
```

หรือแยกเป็นคำสั่ง:

```
npm run build ; pm2 start ecosystem.config.js
```

ค่าเริ่มต้นพอร์ตจะอยู่ที่ `3000` (กำหนดใน `ecosystem.config.js` env)

## โครงสร้างโปรเจกต์สำคัญ

- `src/` : โค้ดต้นฉบับ TypeScript
	- `modules/cronjob` : โมดูลที่เกี่ยวข้องกับ cron job
	- `modules/mail` : บริการส่งอีเมล
	- `modules/sms` : บริการส่ง SMS
	- `modules/scheduler` : scheduler และ endpoints ที่เกี่ยวข้อง
- `views/email` : เทมเพลตอีเมล (`.ejs`)
- `scripts/copy-views.js` : คัดลอก views ไปยัง `dist` หลัง build (ดู `postbuild` ใน `package.json`)
- `ecosystem.config.js` : การตั้งค่าสำหรับ pm2
- `.env_example` : ตัวอย่างตัวแปรแวดล้อม

## การพัฒนาเพิ่มเติม

- เพิ่ม entity ใหม่: วางไฟล์ใน `src/modules/<module>/entities`
- เพิ่ม endpoint / service: สร้าง module/controller/service ตามโครงสร้าง NestJS
