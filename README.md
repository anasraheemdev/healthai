# 🏥 Sehatrix - AI Healthcare Platform

> **Reimagining Healthcare Through Artificial Intelligence**

A premium MERN-based landing page for Sehatrix, a futuristic AI healthcare startup. Built with React, Vite, Tailwind CSS, and Framer Motion.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## ✨ Features

### 🎨 **Premium UI/UX**
- **Modern Glassmorphism Design** - Stunning backdrop blur effects
- **Smooth Animations** - Powered by Framer Motion
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **Dark/Light Mode Ready** - Clean gradient backgrounds

### 🤖 **AI ChatBot**
- **GROQ AI Integration** - Real-time intelligent responses
- **Context-Aware** - Answers only Sehatrix-related questions
- **Quick Actions** - Direct links to schedule, email, WhatsApp
- **Smart Formatting** - Bold, italic, and hyperlink support
- **Off-Topic Detection** - Politely redirects non-healthcare queries

### 📊 **Admin Dashboard**
- **Password Protected** - Secure session-based authentication
- **Contact Form Management** - View, delete, export submissions
- **Newsletter Management** - Track email subscribers
- **Real-time Statistics** - Weekly and monthly analytics
- **Data Export** - Download all data as JSON

### 🔔 **Newsletter System**
- **Email Subscription** - Collect newsletter signups
- **Duplicate Detection** - Prevents multiple subscriptions
- **LocalStorage Database** - No backend required
- **Admin Management** - View and manage subscribers

### 📅 **Calendly Integration**
- **Book Consultations** - Direct scheduling integration
- **Modal Widget** - Smooth popup experience
- **Multiple CTAs** - Strategically placed throughout site

### 📱 **Responsive Sections**
- **Hero Section** - Eye-catching AI-powered visuals
- **About Section** - Bento-style asymmetric layout
- **Features Section** - Interactive hover effects
- **Metrics Section** - Animated counters and statistics
- **Team Section** - Professional member profiles
- **Contact Section** - Functional form with validation
- **Footer** - Newsletter signup and social links

---

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+ and npm/yarn
- Modern web browser

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SehatRix/client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   # Create .env file in client folder
   echo "VITE_GROQ_API_KEY=your_groq_api_key_here" > .env
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:5173
   ```

---

## 📦 Project Structure

```
client/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Sticky floating header
│   │   ├── HeroSection.jsx  # Landing hero with animations
│   │   ├── About.jsx        # About section with stats
│   │   ├── Features.jsx     # AI modules showcase
│   │   ├── Metrics.jsx      # Animated metrics
│   │   ├── Team.jsx         # Team members
│   │   ├── Contact.jsx      # Contact form
│   │   ├── Footer.jsx       # Footer with newsletter
│   │   ├── ChatBot.jsx      # AI chatbot widget
│   │   └── CalendlyWidget.jsx
│   ├── pages/
│   │   └── AdminDashboard.jsx  # Admin panel
│   ├── utils/
│   │   ├── database.js      # LocalStorage operations
│   │   └── helpers.js       # Utility functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── package.json            # Dependencies
└── .env                    # Environment variables
```

---

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Router DOM** - Client-side routing

### **AI Integration**
- **GROQ SDK** - AI chatbot backend
- **Llama 3.1 8B** - Language model

### **Storage**
- **LocalStorage** - Browser-based database
- **Session Storage** - Authentication state

---

## 🌐 Deployment (Vercel)

### **Automatic Deployment**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the `client` folder as root directory

3. **Configure Build Settings**
   ```
   Framework Preset: Vite
   Root Directory: client
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Add Environment Variables**
   ```
   VITE_GROQ_API_KEY = your_groq_api_key
   ```

5. **Deploy** 🚀

### **Manual Deployment**

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

---

## 🔐 Admin Dashboard

### **Access**
- URL: `/admin` or `/admin/dashboard`
- Password: `anas786MALIK@`
- Session: 24 hours

### **Features**
- View contact form submissions
- View newsletter subscribers
- Export all data as JSON
- Delete individual entries
- Clear all data
- Real-time statistics

---

## 🤖 ChatBot Configuration

### **Company Information**
- **Location:** H-8, Islamabad, Pakistan
- **Phone:** +92 346 2440356
- **Email:** anasraheem@obrixlabs.com
- **LinkedIn:** [Obrix Labs](https://www.linkedin.com/company/obrix-labs)
- **Website:** [obrixlabs.com](https://obrixlabs.com)
- **Calendly:** [Schedule Meeting](https://calendly.com/anasraheem48/ai-health-manager)

### **Capabilities**
- Answers Sehatrix-related questions
- Provides contact information
- Explains features and pricing
- Directs to booking links
- Rejects off-topic queries

---

## 📋 Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build            # Production build

# Preview
npm run preview          # Preview production build

# Lint
npm run lint             # Run ESLint
```

---

## 🎨 Design System

### **Colors**
```css
Primary Blue: #007BFF
Secondary Light: #E8F1FF
Accent Cyan: #00D1FF
Primary Dark: #0056b3
```

### **Typography**
- **Font Family:** Poppins (Google Fonts)
- **Headings:** Bold, Gradient text
- **Body:** Light, Readable

### **Animations**
- **Fade In:** Entry animations
- **Slide Up:** Section reveals
- **Hover Scale:** Interactive elements
- **Stagger:** Sequential reveals

---

## 📧 Contact Form

### **Features**
- Name, Email, Message fields
- Client-side validation
- LocalStorage persistence
- Admin dashboard integration
- Toast notifications

### **Newsletter**
- Email subscription
- Duplicate prevention
- Success/Error messages
- Admin management

---

## 🔒 Security Features

- **Password Protection** - Admin dashboard
- **Session Management** - 24-hour expiry
- **Input Validation** - Form security
- **CORS Ready** - API integration support
- **Environment Variables** - Secure API keys

---

## 📱 Responsive Breakpoints

```css
Mobile:  < 640px   (sm)
Tablet:  640-768px (md)
Desktop: 768px+    (lg)
Large:   1024px+   (xl)
```

---

## 🐛 Troubleshooting

### **Build Errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### **Environment Variables**
```bash
# Make sure .env file exists in client folder
# Prefix all variables with VITE_
VITE_GROQ_API_KEY=your_key_here
```

### **Port Already in Use**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

---

## 🚀 Performance Optimizations

- ✅ **Code Splitting** - Lazy loading routes
- ✅ **Image Optimization** - WebP format
- ✅ **Minification** - Production builds
- ✅ **Tree Shaking** - Unused code removal
- ✅ **Caching** - LocalStorage usage
- ✅ **Animations** - GPU-accelerated

---

## 📄 License

This project is built by **Obrix Labs** for Sehatrix.

---

## 🤝 Contributing

This is a private project. For inquiries:
- **Email:** anasraheem@obrixlabs.com
- **LinkedIn:** [Obrix Labs](https://www.linkedin.com/company/obrix-labs)

---

## 📞 Support

Need help? Contact us:
- **Email:** anasraheem@obrixlabs.com
- **Phone:** +92 346 2440356
- **WhatsApp:** [Chat with us](https://wa.me/923462440356)
- **Schedule Meeting:** [Calendly](https://calendly.com/anasraheem48/ai-health-manager)

---

## 🎉 Acknowledgments

- **Powered by:** [Obrix Labs](https://obrixlabs.com)
- **AI Model:** GROQ Llama 3.1 8B
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Styling:** Tailwind CSS

---

**Built with ❤️ by Obrix Labs**

🌐 [obrixlabs.com](https://obrixlabs.com) | 💼 [LinkedIn](https://www.linkedin.com/company/obrix-labs)

