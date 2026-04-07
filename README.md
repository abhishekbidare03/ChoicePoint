# 🎯 ChoicePoint — Zero-Typing Food Decision Coach

> **Food & Health App** | Google Antigravity Hackathon Submission

ChoicePoint eliminates the #1 reason health apps fail: **typing**. Instead of logging food manually, users snap a photo of any menu, buffet, or fridge and receive instant AI-powered recommendations tailored to their current physical and mental context.

## 🚀 Live Demo
Deployed on **Google Cloud Run**: `[Your Cloud Run URL]`

---

## ✅ Chosen Vertical
**Food & Health App** — Smart solution helping individuals make better food choices by leveraging visual input (camera), behavioral context (mood/time), and AI reasoning (Gemini Vision).

---

## 🏗️ Architecture

```
React + Vite (Frontend) ──► Express.js (Backend)
        │                           │
        │                    Gemini 2.0 Flash (Vision AI)
        │
Firebase Auth (Google Sign-In)
Firebase Firestore (User data & history)
Google Cloud Run (Deployment)
```

---

## ⭐ Key Features

### 1. 📸 Snap & Decide (Gemini Vision API)
Users photograph a physical menu board, cafeteria buffet, or fridge contents. The backend sends the image to **Gemini 2.0 Flash** with a context-aware prompt, which identifies available foods and ranks the best 3 options for the user's current state.

### 2. 🧠 Vibe Check — Context Slider
A zero-typing context selector with 5 modes:
- **🧠 Deep Focus** — Recommends brain-boosting foods (omega-3, tyrosine)
- **😰 High Stress** — Recommends cortisol-lowering foods (magnesium, B-vitamins)  
- **💪 Post-Workout** — Recommends protein + electrolyte-rich options
- **🌙 Late Night** — Recommends tryptophan-rich, sleep-friendly foods
- **⚡ Energize** — Recommends sustained energy options (low-GI)

### 3. ⏱️ Friction Timer (Behavioral Psychology)
If a user requests junk food between **11 PM – 4 AM**, the app triggers a 5-minute mindful pause:
1. First asks them to drink a glass of water (hydration often masks hunger)
2. Shows a countdown timer with a mindfulness message
3. If they still want it after 5 minutes, shows the recommendation — it's a real craving

### 4. 📊 Insights Dashboard
Tracks decision history in Firestore with:
- Total decisions logged
- Average food quality score
- Context frequency breakdown with progress bars
- Chronological recent decisions feed

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite 6 |
| Styling | Tailwind CSS (CDN) + Custom CSS |
| Backend | Node.js + Express 5 |
| AI/Vision | Google Gemini 2.0 Flash |
| Auth | Firebase Authentication (Google Sign-In) |
| Database | Cloud Firestore |
| Deployment | Google Cloud Run |

---

## 🔐 Google Services Integration

1. **Gemini 2.0 Flash** — Core AI: vision-based food analysis + context-aware recommendations
2. **Firebase Authentication** — Secure Google Sign-In, zero-password UX
3. **Cloud Firestore** — User profiles, choice history, behavioral analytics
4. **Google Cloud Run** — Containerized production deployment

---

## 📂 Project Structure

```
choicepoint/
├── server/
│   ├── index.js         # Express API server
│   └── prompts.js       # Gemini prompt templates
├── src/
│   ├── components/      # Camera, ContextSlider, ResultCard, FrictionTimer...
│   ├── pages/           # Home, Profile, Insights
│   ├── services/        # api.js, firebase.js
│   └── utils/           # constants.js, helpers.js
├── Dockerfile           # Cloud Run deployment
└── index.html           # Entry point
```

---

## 🚀 Local Development

```bash
# 1. Clone and install
git clone <repo-url>
cd choicepoint
npm install

# 2. Configure environment
cp .env.example .env
# Fill in GEMINI_API_KEY and VITE_FIREBASE_* values

# 3. Start backend
node server/index.js

# 4. Start frontend (separate terminal)
npm run dev
```

---

## 🐳 Cloud Run Deployment

```bash
# Build and deploy
gcloud run deploy choicepoint \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key
```

---

## 💭 Assumptions

1. Users have a modern mobile browser with camera access (Chrome/Safari)
2. Internet connectivity is available for AI analysis
3. Users have a Google account for authentication
4. Gemini Vision performs reasonably on real-world menu/food photos

---

## ♿ Accessibility

- All interactive elements have `aria-label` attributes
- Keyboard navigable throughout
- High-contrast color choices (WCAG AA compliant ratios)
- Screen-reader friendly semantic HTML
- Camera fallback (text input) for users without camera access

---

## 🔒 Security

- Gemini API key kept server-side only (never exposed to client)
- Firebase config uses only public-safe `VITE_` prefixed values
- Input validation on all API endpoints
- File size limits on image uploads (5MB max)
- CORS configured on Express server
