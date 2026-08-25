# 🚀 FluencyLab AI - แพลตฟอร์มเรียนภาษาอังกฤษอัจฉริยะ

เว็บแอปพลิเคชันสำหรับการเรียนรู้ภาษาอังกฤษแบบครบวงจร พัฒนาด้วย **Next.js 15, TypeScript, Tailwind CSS, Web Speech API** และเชื่อมต่อกับ **Google Gemini 2.5 Flash**

---

## ✨ ฟีเจอร์หลัก (Core Features)

1. 🗂️ **Vocabulary Vault (Flashcards & SRS)**:
   - การ์ดคำศัพท์ 3D Flip พร้อมคำอ่าน IPA, ชนิดคำ, ตัวอย่างประโยค และคำแปลไทย
   - เสียงอ่านออกเสียงสำเนียงเจ้าของภาษา (Native Audio) ผ่าน Web Speech API
   - ระบบ Spaced Repetition (SRS) สำหรับจัดระดับความจำ (ลืมแล้ว / ยาก / จำได้ / แม่นมาก)
   - ค้นหา กรองตามหมวดหมู่ (Daily, Business, Travel, Academic, Tech, Idioms) และระดับ (A1-C1)
   - เพิ่มคำศัพท์ของตนเองได้พร้อมคำนวณ XP

2. 🤖 **AI Speaking & Roleplay Partner (AI Tutor)**:
   - จำลองบทสนทนาสถานการณ์จริง: สั่งกาแฟที่คาเฟ่, เช็คอินโรงแรม, สัมภาษณ์งาน, ถามทาง
   - สนทนาด้วยเสียง (Microphone Speech-to-Text) หรือพิมพ์ข้อความ
   - ระบบตรวจจับและให้คำแนะนำไวยากรณ์ (Grammar Feedback) และเสนอสำนวนธรรมชาติ (Native Expression Hints)
   - เชื่อมต่อกับ Google Gemini 2.5 Flash API พร้อมระบบจำลองอัจฉริยะ (Smart Fallback Simulation)

3. 🎯 **Quiz Arena (ประลองควิซ & ไวยากรณ์)**:
   - แบบทดสอบหลากหลายรูปแบบ: Multiple Choice, เติมคำในช่องว่าง, เรียงประโยค (Sentence Reorder), ฟังและสะกดคำ
   - เฉลยและคำอธิบายไวยากรณ์ภาษาไทยอย่างละเอียดทันทีหลังตรวจคำตอบ
   - ระบบคำใบ้ (Hint) และอนิเมชันฉลองชัยชนะด้วย Confetti

4. 📖 **Graded Story Reader (เรื่องสั้นฝึกอ่าน)**:
   - คลังเรื่องสั้นพร้อมแถบคำศัพท์สำคัญ
   - อ่านทีละประโยคพร้อมคลิกฟังเสียง และกดเปิดคำแปลภาษาไทยเทียบเคียง
   - แบบทดสอบวัดความเข้าใจเนื้อเรื่อง (Comprehension Check) พร้อมรับโบนัส XP

5. 🏆 **Gamification & Habit Building**:
   - ระบบนับวัน Streak ต่อเนื่อง (Daily Streak Counter)
   - การเก็บ XP, การเลื่อนระดับ Level, และการปลดล็อกเหรียญรางวัล (Badges Collection)
   - ภารกิจประจำวัน (Daily Quests) เพื่อสร้างวินัยในการเรียนรู้

---

## 🛠️ วิธีการติดตั้งและรันโปรเจกต์ (Installation & Run)

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รันโหมด Development Server
```bash
npm run dev
```
เปิดบราวเซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

### 3. Build สำหรับ Production
```bash
npm run build
npm run start
```

---

## 🔑 การตั้งค่า Google Gemini API (ไม่บังคับ)
ตัวแอปพลิเคชันรองรับทั้ง:
1. การตั้งค่าผ่านหน้าเว็บ UI โดยตรงที่ปุ่ม **⚙️ ตั้งค่า (Settings)** มุมขวาบน
2. หรือสร้างไฟล์ `.env.local` ในโฟลเดอร์โปรเจกต์:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## 📦 วิธีการ Push ขึ้น GitHub

```bash
# 1. ล็อกอินเข้าสู่ GitHub CLI (หากยังไม่ได้ล็อกอิน)
gh auth login

# 2. หรือสร้าง Repository ใหม่และ Push ขึ้น GitHub
gh repo create english-learning-app --public --source=. --remote=origin --push

# หรือใช้คำสั่ง Git ดั้งเดิมหากสร้าง Repo บน GitHub เรียบร้อยแล้ว:
# git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
# git push -u origin main
```
