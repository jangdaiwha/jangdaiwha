# 👋 Hi there / สวัสดีครับ

**AI-directed systems builder.** I design systems, make the architecture calls, and direct AI coding agents to build them. Then I hold the result to tests, safety gates, and written decision records before I trust it to run on its own.

I don't hand-write code. My work is the part before and after the code: deciding what to build, how the pieces fit, where it can fail, and how to prove it works.

The source code for everything below is private. This page shows what each project does.

📱 **Contact / ติดต่อ:** WhatsApp only / WhatsApp เท่านั้น · ID: **ATARA5w4**

[🇬🇧 English](#-english) · [🇹🇭 ภาษาไทย](#-ภาษาไทย)

---

## 🇬🇧 English

### 🧠 Telephante: a multi-agent system that decides from live market data

Live data flows in from a trading platform and goes to a team of role-separated AI agents: scanners, a debater, a devil's advocate, and a synthesizer. Their verdict then has to clear deterministic code checks before anything is acted on.

- **Multi-layer gates** between the AI and execution: an instrument allowlist, order-size caps, and an arming state machine
- **Three-way kill switch**: a dashboard stop button, an emergency script that kills every process, and a manual cut-off at the exchange
- **Decision records** for every call the system makes, with a **fail-closed secret scanner** that refuses to write a record that could leak a key
- **25 architecture decision records (ADRs)** and **140+ test files**, with CI on GitHub Actions
- A local web dashboard showing every agent's status on one screen

### 🧪 Telephante-TOON: cutting LLM token cost without changing the answer

A five-round controlled experiment: does feeding an LLM its data in **TOON** (Token-Oriented Object Notation) instead of JSON save tokens without changing its decisions?

- **~62% fewer input tokens** across 100 test snapshots, with zero parse errors
- Strict quality gate set in advance: TOON must give the **same direction call as JSON at least 98% of the time**
- Tested on synthetic, then real historical data, at a total API cost of a few dollars
- Result: one of three AI scanners passed (**99.5% agreement**) and shipped to the main system; the other two failed the gate and stayed on JSON. Every round is documented, including the failures.

### 📈 IQ System: an automated trading system where an LLM decides and code does the rest

A clear division of labor: the LLM makes the call, while code collects data, executes, and enforces a risk layer the LLM cannot override.

- **20 layered design documents**: data collection, features, strategies, decision engine, risk and execution, scheduling, settlement and validation, acceptance tests
- Separate **backtest** system and **practice mode** (demo account), kept apart from real money behind explicit gates
- An **independent review found 31 issues**, all addressed in the next spec version
- **570+ test files** and a live status dashboard

### ♠️ Poker Brain: decision engines for imperfect-information games

Research and build work on AI that has to decide without seeing all the information. Scope is simulators and play money only.

- **Self-play bridge** (Rust + Python): one interface contract that plugs any "brain" into a game simulator, covering self-play, a GTO solver, an opponent-exploit layer, and a hand ledger
- **Simulator selection by measurement**: benchmarked open-source engines, Rust-based **rs-poker at 293k–751k hands/sec** on one thread vs. **110–1,465 hands/sec** for a Python library, then cross-checked their results scenario by scenario
- **Integer chip accounting** with a conservation check every hand; any drift fails closed
- **Decision knowledge base**: layered playbooks, the math (pot odds, EV), opponent reading, logging, and evaluation

### 🧾 Ledger Engine: a money ledger that refuses to be wrong

A transaction ledger for a small private group, where the database itself enforces the rules.

- Money stored as **integers in the smallest unit**, never floating point
- Business rules and cut-offs **enforced inside the database**, not just in the app
- **Every rejection carries a reason code**
- Identity data **encrypted on the client** before it is saved
- A **risk calculator** with tests behind it
- **~490 automated tests**, and an audit loop where the builder never reviews its own commit
- Built on top of the open-source **pgledger** library

---

### 🛠️ How I work

- **Spec first.** Every project starts as written design documents, and every major choice gets a decision record.
- **AI agents build, separate agents review.** The builder and the reviewer are never the same agent.
- **Tests and gates before trust.** Nothing runs unattended until it passes tests, and nothing touches money without explicit gates and a kill switch.
- **Measure, don't guess.** Benchmarks, A/B tests, and pre-set pass/fail criteria, including publishing the results that failed.

**Tools I direct:** Claude Code and other AI coding agents · Python · Rust · TypeScript · PostgreSQL / Supabase · GitHub Actions · LLM APIs via OpenRouter

---

## 🇹🇭 ภาษาไทย

**คนออกแบบระบบที่สั่งงาน AI ให้สร้าง** ผมออกแบบระบบ ตัดสินใจเรื่องสถาปัตยกรรม แล้วกำกับ AI coding agent ให้เขียนโค้ดตามที่ออกแบบ จากนั้นบังคับให้ทุกอย่างผ่านเทสต์ ด่านความปลอดภัย และบันทึกการตัดสินใจ ก่อนจะยอมให้ระบบทำงานเอง

ผมไม่ได้เขียนโค้ดเอง งานของผมคือส่วนก่อนและหลังโค้ด: ตัดสินว่าจะสร้างอะไร ชิ้นส่วนต่อกันยังไง จะพังตรงไหนได้บ้าง และพิสูจน์ยังไงว่ามันใช้ได้จริง

โค้ดของทุกโปรเจกต์ด้านล่างเป็น private หน้านี้บอกว่าแต่ละโปรเจกต์ทำอะไร

### 🧠 Telephante: ระบบ multi-agent ที่ตัดสินใจจากข้อมูลตลาดสด

ข้อมูลสดจากแพลตฟอร์มเทรดถูกส่งให้ทีม AI agent ที่แยกบทบาทกัน มีตัวสแกน ตัวดีเบต ตัวค้าน และตัวสรุป ผลที่ได้ต้องผ่านด่านตรวจที่เป็นโค้ดล้วนก่อนจะลงมือทำอะไรจริง

- **ด่านตรวจหลายชั้น** คั่นระหว่าง AI กับการส่งคำสั่ง: รายการสินทรัพย์ที่อนุญาต เพดานขนาดออเดอร์ และ state machine สำหรับเปิด/ปิดระบบ
- **Kill switch 3 ทาง**: ปุ่มหยุดบน dashboard, สคริปต์ฉุกเฉินที่ฆ่าทุก process และการตัดที่ฝั่ง exchange โดยตรง
- **บันทึกการตัดสินใจ** ทุกครั้ง พร้อม **ตัวสแกนความลับแบบ fail-closed** ที่ไม่ยอมเขียนบันทึกถ้ามีโอกาสทำ key หลุด
- **ADR 25 ฉบับ** และ **ไฟล์เทสต์กว่า 140 ไฟล์** มี CI บน GitHub Actions
- dashboard เว็บในเครื่อง ดูสถานะ agent ทุกตัวได้ในหน้าเดียว

### 🧪 Telephante-TOON: ลดค่า token ของ LLM โดยไม่ให้คำตอบเปลี่ยน

การทดลองแบบควบคุม 5 รอบ: ถ้าป้อนข้อมูลให้ LLM เป็น **TOON** (Token-Oriented Object Notation) แทน JSON จะประหยัด token ได้โดยที่การตัดสินใจไม่เปลี่ยนไหม

- **ใช้ token ขาเข้าน้อยลงราว 62%** บน snapshot ทดสอบ 100 ชุด parse error เป็นศูนย์
- ตั้งเกณฑ์คุณภาพไว้ล่วงหน้าแบบเข้ม: TOON ต้อง **ให้ทิศทางตรงกับ JSON อย่างน้อย 98%**
- ทดสอบทั้งข้อมูลจำลองและข้อมูลย้อนหลังจริง ค่า API รวมแค่ไม่กี่ดอลลาร์
- ผลลัพธ์: ตัวสแกน 1 ใน 3 ผ่าน (**ตรงกัน 99.5%**) และถูกนำเข้าระบบหลัก อีก 2 ตัวไม่ผ่านเกณฑ์จึงใช้ JSON ต่อ ทุกรอบมีเอกสาร รวมถึงรอบที่ล้มด้วย

### 📈 IQ System: ระบบเทรดอัตโนมัติที่ให้ LLM ตัดสินใจ ส่วนโค้ดทำที่เหลือ

แบ่งหน้าที่ชัด: LLM เป็นคนตัดสิน โค้ดเป็นคนเก็บข้อมูล ส่งคำสั่ง และคุมชั้นความเสี่ยงที่ LLM ข้ามไม่ได้

- **สเปกออกแบบ 20 ฉบับแยกชั้น**: เก็บข้อมูล, feature, กลยุทธ์, ตัวตัดสินใจ, ความเสี่ยงและการส่งคำสั่ง, ตัวจัดตาราง, การตรวจผล, acceptance test
- มีระบบ **backtest** และ **โหมด practice** (บัญชีทดลอง) แยกจากเงินจริง กั้นด้วยด่านที่ต้องผ่านชัดเจน
- **ผ่านการตรวจอิสระที่เจอ 31 ข้อ** แล้วแก้ครบในสเปกฉบับถัดไป
- **ไฟล์เทสต์กว่า 570 ไฟล์** และ dashboard ดูสถานะสด

### ♠️ Poker Brain: สมองตัดสินใจสำหรับเกมที่เห็นข้อมูลไม่ครบ

งานวิจัยและสร้าง AI ที่ต้องตัดสินใจโดยไม่เห็นข้อมูลทั้งหมด ขอบเขตอยู่ที่ simulator และเงินจำลองเท่านั้น

- **Self-play bridge** (Rust + Python): สัญญา interface เดียวที่เสียบ “สมอง” ตัวไหนก็ได้เข้ากับ simulator ครอบคลุม self-play, ตัวแก้ GTO, ชั้นปรับเข้าหาคู่แข่ง และสมุดบันทึกมือ
- **เลือก simulator ด้วยการวัดจริง**: benchmark engine โอเพนซอร์ส ตัว Rust (**rs-poker ได้ 293k–751k มือ/วินาที** ต่อเธรดเดียว) เทียบไลบรารี Python (**110–1,465 มือ/วินาที**) แล้วตรวจผลลัพธ์ข้ามกันทีละสถานการณ์
- **บัญชีชิปเป็นจำนวนเต็ม** ตรวจยอดรวมทุกมือ ถ้าเพี้ยนระบบหยุดทันที (fail closed)
- **ชุดความรู้ตัดสินใจ**: ตำราหลายชั้น คณิตศาสตร์ (pot odds, EV) การอ่านคู่แข่ง การบันทึกและประเมินผล

### 🧾 Ledger Engine: บัญชีเงินที่ไม่ยอมให้ผิด

ระบบบัญชีธุรกรรมสำหรับกลุ่มเล็กๆ ที่ให้ฐานข้อมูลเป็นคนบังคับกติกาเอง

- เก็บเงินเป็น **จำนวนเต็มหน่วยย่อยที่สุด** ไม่ใช้ทศนิยมลอยตัว
- กติกาและเวลาปิดรับ **บังคับที่ฐานข้อมูล** ไม่ใช่แค่ในแอป
- **ทุกการปฏิเสธมี reason code**
- ข้อมูลระบุตัวตน **เข้ารหัสที่เครื่องผู้ใช้** ก่อนบันทึก
- **ตัวคำนวณความเสี่ยง** ที่มีเทสต์ครอบ
- **เทสต์อัตโนมัติราว 490 เคส** และ audit loop ที่คนสร้างไม่ใช่คนตรวจ commit ตัวเอง
- ต่อยอดจากไลบรารีโอเพนซอร์ส **pgledger**

---

### 🛠️ วิธีทำงานของผม

- **สเปกก่อนโค้ด** ทุกโปรเจกต์เริ่มจากเอกสารออกแบบ และทุกการตัดสินใจใหญ่มีบันทึก
- **AI agent สร้าง อีกตัวตรวจ** คนสร้างกับคนตรวจไม่เคยเป็นตัวเดียวกัน
- **เทสต์และด่านก่อนความไว้ใจ** ไม่มีอะไรรันเองจนกว่าจะผ่านเทสต์ และไม่มีอะไรแตะเงินถ้าไม่มีด่านกับ kill switch
- **วัด ไม่เดา** benchmark, A/B test และเกณฑ์ผ่าน/ไม่ผ่านที่ตั้งไว้ก่อน รวมถึงเปิดเผยผลที่ล้มด้วย

**เครื่องมือที่ผมกำกับ:** Claude Code และ AI coding agent อื่นๆ · Python · Rust · TypeScript · PostgreSQL / Supabase · GitHub Actions · LLM API ผ่าน OpenRouter
