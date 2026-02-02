# 🎨 AI-Based Portfolio Generator

A complete full-stack application that helps users create professional portfolios without writing code. Built with React, Node.js, and AI-powered content enhancement.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.2.0-blue)

## ✨ Features

### 🎯 Core Features
- **AI-Powered Content Enhancement** - Auto-refine bio, project descriptions, and summaries
- **Live Preview** - See your portfolio in real-time as you edit
- **Multiple Themes** - 6 beautiful color presets (Blue, Purple, Green, Orange, Pink, Dark)
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Export Options** - Download as HTML, React template, or PDF

### 🚀 Advanced Features
- **Smart Form Validation** - Real-time validation with helpful error messages
- **Portfolio Management** - Save, view, edit, and delete multiple portfolios
- **Dark Mode** - Built-in dark theme support
- **Toast Notifications** - User-friendly success/error messages
- **Error Boundaries** - Graceful error handling
- **In-Memory Fallback** - Works without MongoDB for development

## 🏗️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB + Mongoose** - Database (with in-memory fallback)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **OpenAI Integration** - AI content enhancement (optional)

## 📁 Project Structure

```
PROJECT....2/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── pages/         # Route pages
│   │   │   ├── Home.jsx           # Landing page
│   │   │   ├── Dashboard.jsx     # Main editor
│   │   │   ├── SavedPortfolios.jsx
│   │   │   └── ViewPortfolio.jsx
│   │   ├── shared/        # Shared components
│   │   │   ├── PortfolioForm.jsx
│   │   │   └── LivePreview.jsx
│   │   ├── ui/            # UI components
│   │   │   ├── ThemeControls.jsx
│   │   │   └── ToastContainer.jsx
│   │   └── App.jsx        # Router & layout
│   └── vite.config.js
│
├── server/                # Backend application
│   ├── models/            # Database models
│   │   ├── User.js
│   │   └── Portfolio.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   └── portfolios.js
│   └── index.js
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- MongoDB (optional - uses in-memory fallback for dev)

### Installation & Running

**Step 1: Install backend dependencies**
```bash
cd server
npm install
```

**Step 2: Install frontend dependencies**
```bash
cd ../client
npm install
```

**Step 3: Configure environment (optional)**

Create `server/.env`:
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/ai_portfolio
JWT_SECRET=your-super-secret-jwt-key-change-in-production
OPENAI_API_KEY=sk-your-openai-api-key-here
```

**Step 4: Start the servers**

Terminal 1 - Backend:
```bash
cd server
node index.js
# Server runs on http://localhost:4000
```

Terminal 2 - Frontend:
```bash
cd client
npm run dev
# App runs on http://localhost:5173
```

**Step 5: Open your browser**

Navigate to: **http://localhost:5173**

## 📖 Usage Guide

### 1. Create Your First Portfolio

1. Click **"Get Started"** or **"Dashboard"** from the landing page
2. Fill in your information:
   - Name and professional role
   - About section (bio)
   - Skills (comma-separated)
   - Projects (click "+ Add" to add multiple)
   - Experience and education (JSON format for now)
   - Contact information (JSON format)

3. **Use AI Enhancement** (if OPENAI_API_KEY is configured):
   - Click **"Refine About"** to improve your bio with AI
   - Click **"Enhance All"** for smart suggestions

4. **Choose a Theme**:
   - Click any color swatch (Blue, Purple, Green, Orange, Pink, Dark)
   - Live preview updates instantly
   - Toggle between desktop/mobile preview

5. **Save Your Portfolio**:
   - Click **"Save Portfolio"**
   - Toast notification confirms save with ID
   - Navigate to **"Saved"** to view all portfolios

### 2. View & Manage Portfolios

- Go to **Saved** section
- Click **"View"** on any portfolio for read-only preview
- Click **"Delete"** to remove portfolios
- Portfolios are stored in MongoDB (or in-memory during development)

### 3. Export Options (UI ready, full implementation pending)

- **Export HTML**: Download a static HTML/CSS site
- **Export React**: Get a React component template
- **Export PDF**: Generate a PDF document

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check & DB status |
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/portfolios` | Create portfolio |
| GET | `/api/portfolios` | List user portfolios |
| GET | `/api/portfolios/:id` | Get single portfolio |
| PUT | `/api/portfolios/:id` | Update portfolio |
| DELETE | `/api/portfolios/:id` | Delete portfolio |
| POST | `/api/portfolios/ai/refine` | AI content enhancement |

## 🎨 Customization

### Adding New Color Themes

Edit `client/src/ui/ThemeControls.jsx`:

```javascript
const presets = [
  { name: 'Blue', color: '#2563eb' },
  { name: 'Purple', color: '#7c3aed' },
  // Add your custom colors:
  { name: 'Teal', color: '#14b8a6' },
]
```

### Modifying the Portfolio Layout

Edit `client/src/shared/LivePreview.jsx` to customize:
- Section ordering
- Card designs
- Animation effects
- Typography

## 🚨 Troubleshooting

**Frontend can't connect to backend**
- Ensure backend is running on port 4000
- Check Vite proxy in `client/vite.config.js`

**MongoDB connection failed**
- App automatically uses in-memory fallback
- For persistence, install MongoDB and set `MONGO_URI`

**AI features not working**
- Set `OPENAI_API_KEY` in `server/.env`
- Endpoint returns 400 if key is missing

**Ports already in use**
- Change backend port in `server/.env`
- Change frontend port in `client/vite.config.js`

## 📦 Deployment

### Frontend (Netlify/Vercel)

```bash
cd client
npm run build
# Deploy the dist/ folder
```

Set environment variable:
```
VITE_API_URL=https://your-backend-url.com
```

### Backend (Heroku/Railway/Render)

Set environment variables:
- `NODE_ENV=production`
- `MONGO_URI=mongodb+srv://...` (MongoDB Atlas)
- `JWT_SECRET=your-secret`
- `OPENAI_API_KEY=your-key` (optional)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 🗺️ Roadmap

- [ ] Complete export functionality (HTML/React/PDF)
- [ ] Rich text editor for bio
- [ ] Drag-and-drop section reordering
- [ ] Image uploads for projects
- [ ] Custom domain support
- [ ] Template marketplace
- [ ] SEO optimization
- [ ] Social media sharing

---

**Built with ❤️ using React, Node.js, and AI**

**Current Status**: ✅ Fully functional development environment with live preview, theme selection, save/view/delete portfolios, and AI integration ready.
