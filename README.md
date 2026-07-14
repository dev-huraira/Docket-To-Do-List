# 📖 Docket — Daily Planner & Task List

Docket is a serene, daily planner task list inspired by the simplicity and warmth of paper daily logs and handwriting grids, rebuilt as a clean, modern web application.

Designed for individuals who want a fast, distraction-free environment, Docket avoids the common gamified elements of modern productivity software — there are no complex projects, Kanban boards, confetti bursts, or motivational popups. Instead, it is a quiet, considered personal tool that works.

---

## 🎨 Theme & Design System

Docket features a design-led **Sky Blue** theme optimized for high readability and visual calmness.

### Color Palette

| Role | Tailwind Class | Hex Code | Purpose / Visual Target |
| :--- | :--- | :--- | :--- |
| **Background** | `bg-sky-bg` | `#F0F6F9` | Serene, soft sky-blue wash; provides physical paper warmth |
| **Text** | `text-navy-dark` | `#1A2836` | Deep Prussian navy; high contrast and legibility |
| **Accent** | `text-sky-accent` | `#346E92` | Muted ocean blue; active tabs, input rings, and focus outlines |
| **Checkmarks** | `text-sky-check` | `#5C8FA6` | Quiet slate-blue; soft check states for completed tasks |

### Typography

| Font Family | Classification | Applied To | Design Goal |
| :--- | :--- | :--- | :--- |
| **Lora** | Serif | Title, Date Display | Evokes a high-end personal paper journal feel |
| **Inter** | Sans-Serif | Tasks, UI Labels | Maximum readability at small scales; zero distractions |

---

## 🛠️ Tech Stack

* **Frontend Library**: `React (v18.2.0)`
* **Build Engine**: `Vite (v5.1.4)`
* **Styles**: `Tailwind CSS (v3.4.1)` & `PostCSS (v8.4.35)`
* **Icons**: `Lucide React`
* **Storage**: Browser `LocalStorage` API

---

## ✨ Features

- **Daily Date Header**: Dynamic, elegant date display formatted with custom serif styling (e.g., "Tuesday, July 14").
- **Minimal Input**: A simple, underline-only task input bar with a sky-accent transition on focus.
- **Filter Tabs**: Toggle between view categories:
  - `All`: Active tasks on top, completed tasks in a collapsible folder below.
  - `Active`: Tasks still needing attention.
  - `Completed`: Archived tasks.
- **Collapsible Completed List**: Completed tasks automatically move to a quiet section at the bottom, keeping your active view uncluttered.
- **Dynamic Checkbox**: Custom checkbox buttons that animate the check state and trigger a line strikethrough drawing animation.
- **Micro-Animations**: Uses lightweight CSS transitions for entering items (6px translation slide) and deleted items (180ms delay fade-out).
- **Auto-Persistence**: List items persist automatically across page refreshes and browser sessions.

---

## 📂 Folder Structure

```text
Docket/
├── index.html            # Core HTML template, imports Google Fonts (Lora, Inter)
├── package.json          # Node dependencies and build scripts
├── postcss.config.js     # PostCSS configurations for Tailwind integration
├── tailwind.config.js    # Custom typography & color system mappings
├── vite.config.js        # React plugin declarations for Vite
└── src/
    ├── main.jsx          # App launch file
    ├── index.css         # Keyframes (slideIn, fadeOut, drawStrike) & core styles
    ├── App.jsx           # Global state engine & primary shell layout
    └── components/
        ├── FilterTabs.jsx # Category controller and task counter
        ├── TaskInput.jsx  # Input handler and task submit validator
        ├── TaskItem.jsx   # List item row renderer (checkbox, text, delete button)
        └── TaskList.jsx   # List routing logic & collapsible completed sections
```

---

## ⚙️ Setting Up on a New System

### Prerequisites
Make sure you have **Node.js** (v18.x or above) installed on your system.

### 1. Open Terminal and Navigate to Project
Open your terminal application (Command Prompt, PowerShell, or Git Bash on Windows) and run:
```bash
cd c:\work\Docket
```

### 2. Install Project Dependencies
Run `npm install` to download packages declared in `package.json`:
```bash
npm install
```

### 3. Launch Development Server
Boot up Vite's lightning-fast development engine:
```bash
npm run dev
```
Open the local URL output by the terminal (typically `http://localhost:5173`) in your web browser.

### 4. Build for Production
To bundle and optimize the project for hosting (Vercel, Netlify, Github Pages, etc.):
```bash
npm run build
```
The optimized bundle will be compiled into the `dist/` directory, ready to deploy.
