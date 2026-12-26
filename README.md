# BLURB (ชื่อทำงาน)

Social reading platform สำหรับนักอ่านไทย รอบแรกเป็นเว็บแอป mobile-first ที่ใช้ข้อมูลตัวอย่าง

- หนังสือ คน และรีวิวทั้งหมดเป็นเรื่องแต่ง (`src/lib/data.ts`)
- สิ่งที่ผู้ใช้บันทึกอยู่ใน localStorage ของเบราว์เซอร์นั้น (`src/lib/store.ts`) ยังไม่มีฐานข้อมูลหรือล็อกอิน

## รันในเครื่อง

ต้องมี Node.js 22 ขึ้นไป

```
npm install
npm run dev
```

แล้วเปิด http://localhost:3000

เอกสาร: [blueprint](docs/blueprint.md), [แผน M1](docs/m1-plan.md)
