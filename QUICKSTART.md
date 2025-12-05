# LoLGPT - Quick Start Guide

## 🚀 Your app is ready!

The development server is running at: **http://localhost:5173**

## ✅ What's Included

Your complete AI-powered web app with:

### 💬 Chat Module
- AI-powered conversations with GPT
- Markdown support for rich text
- Chat history saved locally
- Export conversations to TXT

### 🎨 Image Module  
- Text-to-image generation with DALL·E
- Image gallery with favorites
- Download generated images
- Grid/list view modes

### 📄 PDF Module
- Upload and process PDFs
- Extract text automatically
- AI-powered summarization
- PDF viewer with pagination

### 🎤 Voice Module
- Speech-to-text transcription
- Text-to-speech generation
- Record and save audio
- Audio playback controls

## 🎯 Getting Started

1. **Open the app**: Navigate to http://localhost:5173
2. **Explore features**: Click "Get Started" or "Dashboard"
3. **Try without API key**: All features work with simulated responses
4. **Add API key** (optional): See instructions below

## 🔑 Adding Your OpenAI API Key (Optional)

To use real AI features:

1. Get your API key from: https://platform.openai.com/api-keys
2. Create a `.env` file in the `ai` folder
3. Add: `VITE_OPENAI_API_KEY=your_key_here`
4. Restart the dev server

## 🌓 Features

- ✅ Dark/Light mode toggle (top right)
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Local data storage (no backend needed)
- ✅ Export functionality (download your data)
- ✅ Modern, clean UI with TailwindCSS

## 📁 Project Structure

```
ai/
├── src/
│   ├── api/          # OpenAI API integration
│   ├── components/   # Reusable UI components
│   ├── context/      # Global state management
│   ├── modules/      # Chat, Image, PDF, Voice modules
│   ├── pages/        # Home and Dashboard pages
│   └── utils/        # Helper functions
```

## 🛠️ Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 💡 Tips

- All data is stored locally in your browser (IndexedDB + LocalStorage)
- No signup or login required
- Works completely offline (except AI API calls)
- Theme preference persists across sessions
- Export your data anytime

## 🎨 Customization

- Edit `tailwind.config.js` for theme colors
- Modify components in `src/components/`
- Add new modules in `src/modules/`
- Update API settings in `src/api/openai.js`

## 🐛 Troubleshooting

**Port already in use?**
- Stop other Vite servers or change port in `vite.config.js`

**Dependencies not installed?**
- Run `npm install` in the `ai` folder

**API not working?**
- Check your API key in `.env`
- Verify you have credits in your OpenAI account

## 📚 Learn More

- React: https://react.dev
- TailwindCSS: https://tailwindcss.com
- OpenAI API: https://platform.openai.com/docs
- Vite: https://vite.dev

---

**Enjoy building with LoLGPT! 🎉**
