
  # 🌱 AyurSutra MVP

**AyurSutra** is an AI-powered platform for smart Panchakarma management.  
It bridges traditional Ayurvedic healing with modern digital precision by providing:  
- An **AI receptionist (Voice Sutra)** for patients.  
- A **hospital dashboard** for therapy management.  
- A seamless experience for booking, wellness tracking, and feedback.  
## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

This is the **MVP build**, designed to test core functionality and validate the concept.

---

## 🚀 Features

### Patient Side (`/patient`)
- **Voice Sutra AI Agent**  
  Conversational AI receptionist powered by Gemini API.  
  - Guides patients on Panchakarma therapies  
  - Answers FAQs  
  - Nudges patients to book sessions  

- **Therapy Booking System**  
  - Browse therapy cards (title, description, duration, price)  
  - Book sessions via interactive calendar  
  - Real-time slot locking across hospital & patient views  
  - Demo payment flow (mock integration)  

- **Wellness Dashboard**  
  - Track progress: sessions completed vs. planned  
  - Wellness Score = `(sessions_completed / sessions_planned) × 100`  
  - Visual progress bar  

- **Feedback System**  
  - Simple post-session rating (stars or smileys)  
  - Optional comments  

---

### Hospital Side (`/hospital`)
- **Authentication**  
  Role-based login (hospital users only)  

- **Booking Management**  
  - Calendar views: day / week / month  
  - CRUD operations for slots  
  - Manage booking status (booked, completed, cancelled)  

- **AI Scheduling Assistant** *(MVP-light)*  
  - Suggests reschedules when conflicts arise  

- **Therapy Management**  
  - AI-generated pre/post therapy checklists  
  - Editable per session  
  - SOP checklist support  

- **Analytics (basic)**  
  - Track total sessions booked  
  - Track demo revenue metrics  

---

### Shared Features
- QR code check-in / check-out (demo version)  
- Placeholder notifications (Email/WhatsApp)  
- Real-time booking synchronization  
- Error handling & form validation  

---

## 🛠 Tech Stack

- **Frontend**: Next.js (JavaScript, React Hooks)
- **Styling**: TailwindCSS (mobile-first responsive design)  
- **AI Agent**: Gemini API integration  
- **Auth & Data**: JSON/dummy data for MVP (extendable to Supabase/Firebase)  
- **Payments**: Demo mock flow (ready for Razorpay later)  
- **Deployment**: Vercel  

---

