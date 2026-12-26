# BLURB Founding Product Blueprint v0.1

25 ธ.ค. 2569

## 1. Executive Summary

**BLURB คือ Social Reading Platform แบบ “Letterboxd เวอร์ชันหนังสือ”** เริ่มที่ไทย ด้วย responsive web และตั้งเป้าเปิด Closed Beta ก่อนทำ mobile app

- **คืออะไร:** ที่บันทึกการอ่าน ให้คะแนน รีวิว ทำลิสต์ และติดตามรสนิยมของคนอื่น
- **เพื่อใคร:** คนไทยที่อ่านหนังสือและพูดถึงหนังสือออนไลน์อยู่แล้ว (สมมติฐาน)
- **คุณค่าหลัก:** มีประวัติการอ่านของตัวเอง และเจอเล่มต่อไปจากคนที่ไว้ใจรสนิยม
- **ไม่ใช่:** habit tracker, e-book reader, ร้านหนังสือ, AI recommender หรือ social network ทั่วไป

## 2. Decision Register

| สถานะ | รายการ |
| --- | --- |
| ผู้ก่อตั้งยืนยัน | แกน Letterboxd for books; Diary, Ratings, Reviews, Social Discovery; ตลาดแรกไทย, global-ready; ชื่อทำงาน BLURB; ยังไม่เขียนโค้ด |
| ข้อเสนอ | Web-first; Next.js + Supabase; nav 4 จุด + ปุ่ม Log; คำว่า Lists; คะแนนปัจจุบันหนึ่งค่าต่อ Work |
| สมมติฐาน | นักอ่านที่โพสต์เรื่องหนังสืออยู่แล้วจะยอมย้ายมาบันทึก; เพื่อนและ creator ช่วยให้ค้นพบหนังสือได้; ทีมคือ 1 คน + AI |
| ต้องตรวจสอบ | เครื่องหมายการค้าและโดเมน; ความครอบคลุมหนังสือไทย; สิทธิ์ปก; PDPA และกฎหมายคอนเทนต์ |
| รออนุมัติ | Foundation ทั้งฉบับ, ชื่อ, tagline, visual, stack, scope |

**ยืนยันเพิ่ม 27 ธ.ค. 2026:** เปลี่ยนชื่อได้; catalog รวมมังงะ ไลท์โนเวล และนิยายออนไลน์; ทำงาน 7 วันต่อสัปดาห์; ยังไม่มีงบ

## 3. Brand Foundation

⚠️ **ชื่อ BLURB มีความเสี่ยงสูง:** Blurb, Inc. แพลตฟอร์ม self-publishing หนังสือ มี[เครื่องหมายคำว่า BLURB ที่จดในสหรัฐฯ](https://trademark.justia.com/787/17/blurb-78717627.html) ครอบคลุมบริการสื่อสารออนไลน์เกี่ยวกับการพิมพ์หนังสือ ข้อมูลนี้มาจากผลค้นหา ยังไม่ได้เปิดตรวจทะเบียนทางการ และยังไม่ได้ตรวจในไทย ควรให้ทนายเครื่องหมายการค้าตรวจก่อนลงทุนกับโลโก้หรือโดเมน

- **Positioning:** สำหรับคนรักหนังสือที่อยากเก็บและแชร์สิ่งที่อ่าน BLURB คือ social diary ที่พาไปเจอเล่มต่อไปผ่านคนจริง
- **Brand Promise:** ทุกเล่มที่อ่านมีที่เก็บ และมีคนคุยด้วย อ่านจบหรือไม่จบก็ได้
- **Personality:** เป็นกันเอง ช่างคุย มีรสนิยม ไม่ตัดสิน
- **Tone:** ภาษาพูดสุภาพ สั้น ชวนคุย ไม่สั่งสอนและไม่เร่งให้อ่านเยอะ
- **Tagline candidates:** (1) Read. Rate. Relate. (แนะนำ) (2) Every book, a conversation. (3) อ่านแล้วเล่าต่อ
- **Visual brief:** ปกหนังสือเป็นพระเอก, grid โปร่ง, dark/light, สี accent อุ่นหนึ่งสี, sans-serif ที่รองรับไทยดี, serif เฉพาะชื่อหนังสือหรือหัวเรื่อง

**Naming Verification Checklist**

- [ ] ทะเบียนกรมทรัพย์สินทางปัญญาไทย, USPTO, WIPO
- [ ] โดเมน .com / .app / .co
- [ ] App Store และ Google Play
- [ ] Instagram, TikTok, X, Facebook
- [ ] การออกเสียงและสะกดของคนไทย (เบลิร์บ) และความหมายในภาษาอื่น
- [ ] เตรียมชื่อสำรองอย่างน้อย 3 ชื่อ

## 4. Target User & Jobs to Be Done

**Early adopter ที่แนะนำ (Hypothesis Persona):** นักอ่านไทยอายุราว 18–30 ที่อ่านอย่างน้อยเดือนละเล่ม และโพสต์หรือตามรีวิวบน Instagram, TikTok หรือ X อยู่แล้ว เหตุผล: มีพฤติกรรมที่ย้ายมาได้ เข้าถึงผ่าน creator ได้ และสร้างคอนเทนต์ให้คนอื่นอ่าน

**Jobs to Be Done**

- อ่านจบแล้ว อยากเก็บความรู้สึกไว้ก่อนลืม
- กำลังหาเล่มต่อไป อยากรู้ว่าคนรสนิยมใกล้กันชอบอะไร
- เจอเล่มน่าสนใจ อยากเก็บไว้ไม่ให้หาย

คู่แข่งต่างประเทศมีแล้ว เช่น [StoryGraph, Fable, Hardcover](https://www.bookishelf.com/goodreads-alternatives/) และ Goodreads ช่องว่างที่ต้องพิสูจน์คือ หนังสือไทย ภาษาไทย และชุมชนไทย ยังไม่ได้สำรวจคู่แข่งในไทยอย่างครบถ้วน

**Validation Plan**

| การทดสอบ | จำนวน | ผ่านเมื่อ (เกณฑ์สมมติ) |
| --- | --- | --- |
| สัมภาษณ์พฤติกรรม | 12–15 คน | ≥8 คนเล่าเหตุการณ์จริงล่าสุดที่มีปัญหาในการจำ บันทึก หรือหาเล่มต่อไป; มีคนไม่โพสต์ ≥4 คน |
| Clickable prototype (ทำใน M2) | 6–8 คน | ≥5 คน log หนังสือได้เองโดยไม่ช่วย |
| Waitlist จาก creator 3–5 ราย (หลังคัดชื่อเบื้องต้น หรือไม่ใช้ชื่อแบรนด์) | 2 สัปดาห์ | ≥150 คน |
| ทดสอบ catalog ด้วย ISBN ไทย | 200 เล่ม + นิยายออนไลน์ 20 เรื่อง | ได้อัตราพบข้อมูลและปก และเลือกแนวทางตามเกณฑ์ใน [m1-plan.md](m1-plan.md) |

**คำถามสัมภาษณ์**

1. เล่าเล่มล่าสุดที่อ่านให้ฟังหน่อย รู้จักเล่มนั้นจากไหน
2. ตอนอ่านจบ คุณทำอะไรต่อ
3. ครั้งล่าสุดที่เลือกเล่มใหม่ ตัดสินใจอย่างไร
4. ตอนนี้จำได้อย่างไรว่าอ่านอะไรไปแล้วหรืออยากอ่านอะไร
5. เคยลองแอปหรือวิธีไหนแล้วเลิก เพราะอะไร

## 5. Product Principles & Core Loop

**หลักการ**

1. บันทึกได้ในไม่กี่แตะ ทุกช่องนอกจากหนังสือเป็นตัวเลือก
2. ไม่จัดอันดับคนจากจำนวนที่อ่าน ไม่มี streak
3. คนมาก่อนอัลกอริทึม
4. Work เป็นศูนย์กลางของคะแนนและรีวิว
5. ผู้ใช้เป็นเจ้าของข้อมูล ลบและ export ได้

**Core Loop:** ค้นพบ → Want to Read → อ่าน → log + คะแนน/รีวิว → ปรากฏใน feed ของผู้ติดตาม → คนอื่นเก็บเล่มนั้น → ค้นพบเล่มต่อไป

**First session (ไม่เกิน 3 นาที, ข้ามได้ทุกขั้น):** เลือกหนังสือที่เคยอ่านแล้วให้คะแนน → เลือก 4 เล่มโปรด → ติดตามผู้อ่าน/creator ที่แนะนำ → เข้า Home ที่มีเนื้อหาแล้ว

**เหตุผลที่กลับมา:** อ่านจบต้องมาบันทึก, มีคนตอบรีวิว, เห็นเล่มใหม่จากคนที่ตาม, เปิดหา Want to Read ตอนจะซื้อหนังสือ

## 6. MVP Scope

**Must-have for Closed Beta**

| Feature | User Value | Priority | Dependency | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| Sign up + Profile + 4 เล่มโปรด | มีตัวตนนักอ่าน | P0 | Auth | สมัคร ตั้ง username ไม่ซ้ำ และมี public profile ได้ |
| Search + Book page (Work/Edition) | หาเล่มเจอ | P0 | Catalog | ค้นชื่อไทย อังกฤษ ISBN ได้ |
| เพิ่มหนังสือที่หาไม่เจอ | ไม่ติดทางตัน | P0 | Moderation | ส่งแล้วใช้ log ได้ทันที มีสถานะรอตรวจ |
| Status + Diary + อ่านซ้ำ | ประวัติการอ่าน | P0 | Catalog | อ่านซ้ำได้หลายรอบ วันที่ไม่บังคับ |
| Rating + Review + spoiler | แสดงความเห็น | P0 | Diary | ให้อย่างใดอย่างหนึ่งได้ แก้และลบได้ |
| Follow + Feed + Like | ค้นพบผ่านคน | P0 | Profile | การ log หนึ่งครั้งเกิด feed item เดียว |
| Lists (public/private, จัดลำดับ) | คัดสรรและแชร์ | P0 | Catalog | แชร์ลิงก์ได้ private ไม่มีใครอื่นเห็น |
| Report + Block | ปลอดภัย | P0 | Social | เนื้อหาคนที่ block ไม่แสดง |

**Required before Public Beta**

| Feature | User Value | Priority | Dependency | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| Comment | คุยต่อจากรีวิว | P1 | Moderation | ลบและ report ได้ |
| Notifications ในแอป | รู้ว่ามีคนตอบ | P1 | Social | รวมกลุ่มการแจ้งเตือนซ้ำ |
| Delete account + Export | คุมข้อมูลตัวเอง | P1 | ทุกตาราง | ดาวน์โหลด CSV และลบได้เอง |
| Admin queue + รวมเล่มซ้ำ | คุณภาพข้อมูล | P1 | Catalog | merge โดย log ไม่หาย |
| Import Goodreads CSV | ย้ายง่าย | P1 | Catalog | แสดงรายการที่จับคู่ไม่ได้ |
| English UI | global-ready | P2 | i18n ตั้งแต่แรก | สลับภาษาได้ |

**Later:** Expo mobile app, popular/trending จากข้อมูลจริง, list search, favorite authors, สถิติส่วนตัว, Premium

**Out of Scope:** DM, marketplace, e-book reader, book club ซับซ้อน, AI recommendation ขั้นสูง, gamification, challenges, billing, publisher dashboard, โฆษณา

## 7. User Journeys & Information Architecture

| Journey | ขั้นตอน |
| --- | --- |
| สมัคร | สมัคร → username → เล่มที่เคยอ่าน → follow แนะนำ → Home |
| หาและเก็บ | Search → Book page → Want to Read |
| บันทึกการอ่าน | ปุ่ม Log → เลือกเล่ม → สถานะ, ฉบับ, วันที่ (ไม่บังคับ) → บันทึก |
| คะแนนและรีวิว | ในหน้า Log เดียวกัน ใส่ดาว ข้อความ spoiler |
| Feed | ดูโปรไฟล์ → Follow → เห็นกิจกรรม → เก็บเล่มจาก feed |
| List | สร้าง → เพิ่มเล่ม → จัดลำดับ → public → แชร์ |

**Navigation ที่เสนอ:** Home, Search, ปุ่ม **+ Log**, Notifications, Profile

- รวม Community เข้ากับ Home เพราะใช้ข้อมูลเดียวกัน Home มีแท็บ Following และ Explore
- Log เป็นปุ่ม action เปิด sheet ไม่ใช่หน้าปลายทาง
- Search รวม Discover: ช่องค้นหาด้านบน ด้านล่างเป็นลิสต์คัดสรร
- Mobile ใช้ bottom bar, desktop ใช้ top bar ที่มีช่องค้นหาถาวร

ต่างจากโครงเดิมตรงตัด Community และเพิ่ม Notifications รออนุมัติ

**Feed แสดง:** อ่านจบ/DNF, คะแนน, รีวิว, list ใหม่ ส่วน Want to Read รวมเป็นการ์ดรายวัน การแก้ไขไม่สร้างรายการใหม่

## 8. Screen Inventory

ทุกหน้าใช้ skeleton ตอนโหลด และมีปุ่มลองใหม่เมื่อ error โดยไม่ล้างข้อความที่พิมพ์ค้าง

| หน้า | Purpose | Components | Primary Action | Empty state | Privacy |
| --- | --- | --- | --- | --- | --- |
| Onboarding | เริ่มใช้ | form, เลือกเล่ม, คนแนะนำ | ไปต่อ | ข้ามได้ | แจ้งว่าโปรไฟล์ public |
| Home | ดูกิจกรรม | Following / Explore | เก็บเล่ม | ลิสต์คัดสรร + คนแนะนำ | ซ่อน private และคนที่ block |
| Search | หาหนังสือ คน ผู้เขียน | ช่องค้นหา, ตัวกรอง | เปิดผล | ปุ่มเพิ่มหนังสือ | ไม่แสดงบัญชีที่ block |
| Book page | ข้อมูลผลงาน | ปก, ฉบับ, คะแนน, รีวิว | Log | "เป็นคนแรกที่รีวิว" | พับ spoiler |
| Log sheet | บันทึก | สถานะ, วันที่, ดาว, รีวิว | Save | ค่าเริ่มต้นวันนี้ แก้ได้ | เลือกการมองเห็น |
| Review | อ่านและคุย | รีวิว, like, comment | Like/ตอบ | ยังไม่มีความเห็น | report, block |
| Profile | ตัวตน | 4 เล่มโปรด, diary, reviews, lists | Follow | ชวน log เล่มแรก | เจ้าของเท่านั้นที่แก้ |
| List | คัดสรร | ชื่อ, คำอธิบาย, เล่ม | แชร์ | ชวนเพิ่มเล่ม | private ตอบเป็น not found |
| Notifications | สิ่งที่เกี่ยวกับเรา | รายการรวมกลุ่ม | เปิด | ยังไม่มีแจ้งเตือน | เห็นเฉพาะเจ้าของ |
| Settings | บัญชีและข้อมูล | ภาษา, export, delete, blocks | บันทึก | — | ยืนยันตัวตนก่อนลบ |

## 9. Technical Recommendation

**แนะนำ Responsive Web-first** เพราะทำโค้ดชุดเดียว แชร์ลิงก์รีวิวและลิสต์ได้ทันที หน้าหนังสือติด Google ได้ และแก้บั๊กโดยไม่รอ store review

| ทางเลือก | ข้อดี | ข้อเสีย |
| --- | --- | --- |
| **Web-first (แนะนำ)** | เร็ว ถูก แชร์ง่าย | push และความรู้สึกแบบแอปด้อยกว่า |
| Mobile-first | บันทึกสะดวก | คนต้องโหลดก่อนเห็นคุณค่า |
| พร้อมกัน | ครบ | งาน UI และ QA เกือบสองเท่า |

**Stack:** Next.js + TypeScript บน Vercel; Supabase (PostgreSQL, Auth, Storage, Row Level Security คือกฎในฐานข้อมูลว่าใครอ่านหรือแก้แถวไหนได้); PostHog; Figma; GitHub repo เดียว แยก business logic และ validation เป็นโฟลเดอร์กลางเพื่อใช้กับ Expo ภายหลัง

**Deployment:** dev, preview ต่อ pull request, production; แยก Supabase สำหรับทดสอบกับของจริง และ backup ก่อนเปิด beta

**ยังไม่ควรสร้าง:** microservices, search engine แยก, recommendation engine, Expo app, monorepo tooling

**ข้อจำกัดเมื่อไม่มีงบ**

- [Vercel Hobby](https://vercel.com/docs/plans/hobby) ใช้ได้เฉพาะงานส่วนตัวที่ไม่เชิงพาณิชย์ ต้องตรวจว่า beta ของสตาร์ทอัพเข้าข่ายไหม ก่อนมีรายได้ต้องย้ายแผนหรือผู้ให้บริการ
- Supabase Free พักโปรเจกต์เมื่อไม่มีการใช้งาน มีพื้นที่ฐานข้อมูลจำกัด และ[ไม่มี backup](https://github.com/orgs/supabase/discussions/21044) จึงต้อง export เอง
- ไม่นำเข้า Open Library ทั้งก้อน: นำเข้าเฉพาะชุด seed และค้นเพิ่มตามคำขอของผู้ใช้

## 10. Conceptual Data Model

| Entity | ความสัมพันธ์และกฎ |
| --- | --- |
| Account / Profile | 1:1, username ไม่ซ้ำ (ไม่สนตัวพิมพ์) |
| Work | ผลงาน; มีหลาย Edition และหลายชื่อตามภาษา |
| Edition | ฉบับพิมพ์: ภาษา สำนักพิมพ์ ปก ISBN; ISBN ไม่ซ้ำเมื่อมี |
| Person / Contribution | คนหนึ่งคนมีบทบาทได้: ผู้เขียน (ระดับ Work), ผู้แปลและนักวาด (ระดับ Edition) |
| Shelf entry | สถานะปัจจุบัน 1 รายการต่อ user + Work |
| Reading session | ประวัติแต่ละรอบ: เริ่ม จบ DNF ฉบับ; มีได้หลายรอบ |
| Rating | คะแนนปัจจุบัน 1 ค่าต่อ user + Work; 0.5–5 |
| Review | ผูก Work, อ้างรอบอ่านและฉบับได้; อ่านซ้ำเขียนใหม่ได้ |
| List / List item | มีเจ้าของ, public/private; Work ไม่ซ้ำในลิสต์เดียว; มีลำดับ |
| Follow, Like, Comment, Block, Report | follow และ like ไม่ซ้ำ; ห้าม follow ตัวเอง |
| Activity / Notification | สร้างจากเหตุการณ์หลัก หนึ่ง action หนึ่งรายการ |
| Source record | ข้อมูลมาจากไหน เมื่อไร รหัสฝั่ง provider |

**กฎสำคัญ**

- **คะแนน:** อยู่ที่ Work เพื่อไม่ให้กระจายตามฉบับ เมื่อให้คะแนนใหม่ตอนอ่านซ้ำ คะแนนปัจจุบันเปลี่ยน แต่แต่ละรอบเก็บคะแนน ณ ตอนนั้นไว้ ค่าเฉลี่ยนับคนละหนึ่งเสียง
- **รีวิว:** เก็บของเดิมทุกรอบ การแก้ไขแสดงว่า "แก้ไขแล้ว" และยังไม่เก็บทุกเวอร์ชันใน MVP
- **Privacy/Ownership:** ผู้ใช้แก้ได้เฉพาะข้อมูลตัวเอง; catalog เป็นของกลาง แก้ผ่านการตรวจ
- **เล่มซ้ำ:** จับคู่ด้วย ISBN ก่อน แล้วชื่อ + ผู้เขียนเป็นแค่ข้อเสนอให้คนตรวจ ห้าม merge อัตโนมัติจากชื่อ; merge แล้วย้ายความสัมพันธ์และเก็บ redirect
- **การลบ:** ลบบัญชีแล้วลบข้อมูลส่วนตัว รีวิว ลิสต์ คอมเมนต์ของตัวเอง; Work ที่เคยเสนอยังอยู่แบบไม่ระบุตัว
- **Pagination:** cursor (โหลดต่อจากรายการล่าสุด) สำหรับ feed, reviews, diary
- **Search:** PostgreSQL + trigram และชื่อเรียกอื่น; ต้องทดสอบภาษาไทยจริง เพราะไม่เว้นวรรคระหว่างคำ

**ตัดสินก่อนทำ Schema:** หนังสือชุด/มังงะหลายเล่มนับอย่างไร, เล่มรวมเรื่องสั้น, ผู้ใช้อ่านซ้อนสองรอบได้ไหม, default การมองเห็นของ diary

**มังงะ ไลท์โนเวล นิยายออนไลน์**

- Work มีชนิด: หนังสือ, มังงะ, ไลท์โนเวล, นิยายออนไลน์
- เพิ่ม Series: หนึ่งเล่มคือหนึ่ง Work ที่มีลำดับเล่ม ให้คะแนนรายเล่มได้ คะแนนทั้งชุดไว้ภายหลัง
- นิยายออนไลน์: ไม่ต้องมี ISBN, มีสถานะกำลังลง/จบ และลิงก์ไปแพลตฟอร์มต้นทาง ไม่คัดลอกเนื้อเรื่อง
- มีป้ายเนื้อหา 18+ และซ่อนเป็นค่าเริ่มต้น เกณฑ์อายุต้องให้กฎหมายตรวจ

## 11. Metadata Strategy

**แนะนำ:** seed จาก Open Library, ให้ผู้ใช้เติมส่วนที่ขาด, และขอไฟล์ข้อมูลจากสำนักพิมพ์ไทย ไม่ใช้ Google Books เป็นฐานหลัก

| แหล่ง | สิ่งที่ตรวจพบ | ผลต่อ BLURB |
| --- | --- | --- |
| [Google Books](https://developers.google.com/books/terms.html) | ห้ามเก็บค่าบริการจากผู้ใช้แอป หากไม่มีข้อตกลงหรือหนังสืออนุญาตจาก Google | ขัดกับ Freemium |
| [Open Library API](https://openlibrary.org/developers/api) | ไม่ได้มีไว้เป็น backend ของบริการภายนอก; 1–3 requests/วินาที; bulk ให้ใช้ data dump | นำเข้า dump เก็บในฐานของเรา |
| [Open Library Covers](https://openlibrary.org/dev/docs/api/covers) | ให้ใช้แสดงผล ไม่ใช่ดาวน์โหลดจำนวนมาก; จำกัดเมื่อเรียกด้วย ISBN | แสดงผ่าน URL และใส่ลิงก์กลับ |
| [Open Library licensing](https://openlibrary.org/developers/licensing) | ไม่อ้างสิทธิ์ใหม่ แต่เตือนว่าบางข้อมูลอาจติดสิทธิ์ | ต้องให้กฎหมายตรวจ โดยเฉพาะปก |

ตรวจเอกสารวันที่ 25 ธ.ค. 2026 บางหน้าเป็นสำเนาเก็บไว้ 1–2 วันก่อน ยังไม่ได้อ่าน Google APIs ToS เรื่อง caching

- **Coverage:** ยังไม่รู้สำหรับหนังสือไทย วัดด้วย 200 ISBN หลายหมวดและสำนักพิมพ์
- **Import/Provenance:** ทุกข้อมูลเก็บแหล่ง เวลา และรหัสต้นทาง; ข้อมูลที่คนแก้แล้วไม่ถูก import ทับ
- **User submission:** ชื่อ + ผู้เขียนพอ ปกและ ISBN ไม่บังคับ; เตือนเล่มคล้ายก่อนสร้าง
- **Missing cover:** ปกตัวอักษรอัตโนมัติจากชื่อเรื่อง
- **ปกที่ผู้ใช้อัปโหลด:** ต้องมีช่องทางแจ้งลบ

## 12. Trust, Safety & Privacy

**ขั้นต่ำก่อนเปิด (ด้านระบบ)**

- Supabase Auth; ตรวจสิทธิ์ฝั่ง server และ RLS ทุกตาราง พร้อมเทสว่าคนอื่นอ่านข้อมูล private ไม่ได้
- Validate input, rate limit การสมัคร รีวิว คอมเมนต์ follow
- อัปโหลดรูป: จำกัดชนิดและขนาด ลบ metadata ในรูป
- Secrets อยู่ฝั่ง server เท่านั้น
- Public โดยปริยาย: โปรไฟล์ รีวิว ลิสต์ public; Private: email, block, report, ลิสต์ private
- Report, block, spoiler, delete, export

**ให้ผู้เชี่ยวชาญกฎหมายตรวจ:** PDPA (GDPR เมื่อมีผู้ใช้ EU), Terms, Privacy Policy, อายุขั้นต่ำ, ความรับผิดต่อคอนเทนต์ผู้ใช้และการแจ้งลบ, กฎหมายคอมพิวเตอร์และหมิ่นประมาท, สิทธิ์ปก

**ความเสี่ยงหลัก:** spam ลิงก์, คุกคาม, สปอยล์, บัญชีปั่นคะแนน, รีวิวที่คัดลอกมา

**Review gates:** ก่อน Closed Beta ทดสอบ RLS; ก่อน Public Beta ต้องผ่านกฎหมาย ทดลองกู้ backup และมีคนดูแล report ภายในเวลาที่ประกาศ

## 13. Analytics & Success Metrics

**Events:** signup\_completed, book\_searched (พบ/ไม่พบ), book\_submitted, status\_set, session\_logged, rating\_set, review\_published, list\_published, user\_followed, want\_to\_read\_added (พร้อมที่มา)

**North Star ที่เสนอ: Weekly Reading Contributors** คือจำนวนคนไม่ซ้ำต่อสัปดาห์ที่มี quality activity อย่างน้อย 1 ครั้ง: log จบ/DNF, ให้คะแนน, เขียนรีวิว หรือเผยแพร่ลิสต์ 3+ เล่ม

- ปรับจาก “Quality Activities” เพราะนับจำนวนครั้งจะถูกคนใช้หนักหรือการ import ดันตัวเลข
- ไม่นับ like, การแก้ไข และข้อมูลที่ import
- **ตัวคู่:** สัดส่วน Want to Read ที่มาจากเนื้อหาของคนอื่น วัดว่า social discovery ทำงานจริง

| Metric | นิยาม | เป้าสมมติ |
| --- | --- | --- |
| Activation | ใน 7 วัน มี 3+ เล่มในคลัง, ให้คะแนนหรือ log 1 ครั้ง และ follow 1 คน | >50% |
| D7 retention | กลับมาทำ core action หรือเก็บเล่ม ช่วงวันที่ 7–13 | >25% |
| D30 retention | แบบเดียวกัน ช่วงวันที่ 30–36 | >15% |
| Depth | มี 3+ reading logs ใน 30 วัน | >30% |
| Reach | ผู้ใช้ลงทะเบียน | 1,000 |

ตัวเลขทั้งหมดไม่ใช่ benchmark อ่านผลแยกตามกลุ่มสัปดาห์ที่สมัคร และสัมภาษณ์คนที่เลิกใช้ประกอบ เมื่อคนยังน้อยให้ดูจำนวนคนจริงคู่กับเปอร์เซ็นต์

## 14. Roadmap & Milestones

สมมติ 1 คน + AI ประมาณ 20 ชั่วโมง/สัปดาห์ รวมราว 7 เดือนถึง Public Beta ถ้าเวลาหรือ scope เปลี่ยนต้องประเมินใหม่

| Milestone | ประเภท / เวลา | Goal และ Deliverables | Dependency | Definition of Done | ต้องอนุมัติ |
| --- | --- | --- | --- | --- | --- |
| M1 Validate | Validation, 4 สัปดาห์ | สัมภาษณ์, waitlist, ทดสอบ ISBN, ตรวจชื่อ | อนุมัติ Foundation | ครบตาม Validation Plan ยกเว้น prototype | ไปต่อ/ปรับ, ชื่อ |
| M2 Prototype | Design, 4 สัปดาห์ | PRD, Figma, ทดสอบผู้ใช้ | M1 | ≥5 คน log ได้เอง | scope และ visual |
| M3 Core | Development, 7 สัปดาห์ | auth, catalog, diary, rating, review | M2 | flow หลักผ่านเทส | data model |
| M4 Social | Development, 6 สัปดาห์ | follow, feed, lists, report/block | M3 | ทดสอบ RLS ผ่าน | พร้อม Closed Beta |
| M5 Closed Beta | Launch, 6 สัปดาห์ | 30–100 คน + creator | M4 | แก้บั๊กร้ายแรง มี retention จริง | เปิด Public |
| M6 Public Beta | Launch, 4 สัปดาห์ | comment, notifications, export, import, กฎหมาย | M5 | ผ่าน review gates | วันเปิด |

**Cold start:** ให้ผู้ก่อตั้งและ seed readers 20–30 คนเขียนรีวิวก่อนเปิด, ทำลิสต์คัดสรรกับ creator และร้านหนังสือ, Explore แทน feed ว่าง, เติม catalog จากเล่มที่กลุ่ม beta อ่านจริง, โชว์คะแนนเฉลี่ยเมื่อมีผู้ให้ครบจำนวนขั้นต่ำ

**รายได้ภายหลัง:** Premium (สถิติ, ปรับแต่งโปรไฟล์), affiliate, publisher partnership โดย social พื้นฐานฟรีเสมอ

ทำได้ 7 วันต่อสัปดาห์ แต่ยังไม่ทราบชั่วโมงต่อวัน จึงคงประมาณการเดิม catalog ที่กว้างขึ้นเพิ่มงานใน M3 เมื่อยังไม่มีงบ ให้ตรวจชื่อเบื้องต้นเองจากฐานข้อมูลฟรี และหาคำปรึกษากฎหมายก่อนเปิด Public Beta

## 15. Risk Register

| Risk | Impact | Likelihood | Mitigation | Validation Needed |
| --- | --- | --- | --- | --- |
| ชื่อชนเครื่องหมายการค้า | สูง | สูง | ตรวจก่อนทำแบรนด์ มีชื่อสำรอง | ทนายเครื่องหมายการค้า |
| หนังสือไทยไม่ครบ | สูง | สูง | user submission, สำนักพิมพ์ | ทดสอบ 200 ISBN |
| คนไม่ย้ายจาก IG/TikTok/แอปเดิม | สูง | กลาง-สูง | แชร์การ์ดรีวิวออกไปได้, import | สัมภาษณ์, beta retention |
| Feed ว่าง | สูง | สูง | seed community, curation | activation ใน beta |
| สิทธิ์ปกและข้อมูล | สูง | กลาง | provenance, แจ้งลบ | กฎหมาย |
| Scope เกินกำลังคนเดียว | สูง | สูง | ตัดตาม P0, ทบทวนทุก milestone | เวลาจริงต่อสัปดาห์ |
| ข้อมูล private รั่ว | สูง | กลาง | RLS + เทส | security review |
| Spam/คุกคาม | กลาง | กลาง | rate limit, report, block | beta |

## 16. Founder Decisions

1. มีเวลาวันละกี่ชั่วโมง และเขียนโค้ดเองได้แค่ไหน
2. อนุมัติ Web-first และเลื่อน mobile app ไปหลัง Public Beta ไหม
3. เข้าถึงนักอ่านหรือ creator กลุ่มไหนได้แล้วสำหรับสัมภาษณ์

## 17. Recommended Next Step

**ทำ M1 Validate (4 สัปดาห์) ยังไม่เขียนโค้ด**

- [ ] ตรวจชื่อตาม checklist
- [ ] สัมภาษณ์ 12–15 คน
- [ ] ทดสอบ ISBN หนังสือไทย 200 เล่ม
- [ ] เปิด waitlist ร่วมกับ creator 3–5 ราย
