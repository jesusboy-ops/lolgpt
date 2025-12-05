# LoLGPT - Troubleshooting Guide

## Common Issues and Solutions

### ✅ Tailwind CSS Not Working

**Issue**: Utilities like `bg-white` not recognized

**Solution**: 
- Ensure `vite.config.js` uses PostCSS (not `@tailwindcss/vite` plugin)
- Verify `postcss.config.js` includes `tailwindcss` and `autoprefixer`
- Check `tailwind.config.js` content paths include all source files
- Restart dev server after config changes

**Fixed Configuration**:
```js
// vite.config.js
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js',
  },
})
```

---

### 🔧 Development Server Issues

**Port Already in Use**
```bash
# Kill process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or change port in vite.config.js
export default defineConfig({
  server: {
    port: 3000
  }
})
```

**Server Won't Start**
1. Delete `node_modules` and reinstall:
   ```bash
   rmdir /s /q node_modules
   npm install
   ```
2. Clear Vite cache:
   ```bash
   rmdir /s /q node_modules/.vite
   ```

---

### 📦 Dependency Issues

**React Version Conflicts**
- The app uses React 19
- Some packages may require `--legacy-peer-deps`
- Already configured with compatible versions

**Missing Dependencies**
```bash
npm install
```

**Outdated Dependencies**
```bash
npm update
```

---

### 🔑 API Key Issues

**API Key Not Working**
1. Check `.env` file exists in `ai/` folder
2. Verify format: `VITE_OPENAI_API_KEY=sk-...`
3. Restart dev server after adding key
4. Check OpenAI account has credits

**Environment Variables Not Loading**
- Must start with `VITE_` prefix
- Restart server after changes
- Don't commit `.env` to git

---

### 💾 Storage Issues

**IndexedDB Not Working**
- Check browser supports IndexedDB
- Clear browser data if corrupted
- Open DevTools → Application → IndexedDB

**LocalStorage Full**
- Clear old data: DevTools → Application → Local Storage
- Export important data first

---

### 🎨 Styling Issues

**Dark Mode Not Working**
1. Check `html` element has `class="dark"`
2. Verify `UserContext` is wrapping app
3. Clear localStorage: `localStorage.clear()`

**Styles Not Applying**
1. Check `styles.css` is imported in `main.jsx`
2. Verify Tailwind directives are present
3. Restart dev server

---

### 📄 PDF Module Issues

**PDF Not Loading**
- Check file is valid PDF
- Verify `pdfjs-dist` is installed
- Check browser console for errors
- Try smaller PDF file first

**PDF Worker Error**
- Worker loads from CDN by default
- Check internet connection
- Or download worker locally

---

### 🎤 Voice Module Issues

**Microphone Not Working**
- Grant microphone permissions
- Check browser supports MediaRecorder API
- Use HTTPS in production (required for mic access)

**Speech Recognition Not Working**
- Add OpenAI API key for Whisper
- Or use Web Speech API (Chrome only)
- Check browser compatibility

---

### 🖼️ Image Module Issues

**Images Not Generating**
- Add OpenAI API key
- Check API credits
- Verify internet connection
- Placeholder images work without API key

**Images Not Downloading**
- Check browser download permissions
- Try different browser
- Check disk space

---

### 🔍 Debugging Tips

**Open Browser DevTools**
- Press `F12` or `Ctrl+Shift+I`
- Check Console tab for errors
- Check Network tab for API calls
- Check Application tab for storage

**Check Vite Dev Server**
- Look for errors in terminal
- Check HMR (Hot Module Replacement) is working
- Verify all imports are correct

**React DevTools**
- Install React DevTools extension
- Inspect component tree
- Check props and state

---

### 🚀 Build Issues

**Build Fails**
```bash
# Clear cache and rebuild
npm run build -- --force
```

**Build Size Too Large**
- Enable code splitting
- Lazy load components
- Optimize images

---

### 🌐 Browser Compatibility

**Recommended Browsers**:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

**Known Issues**:
- IE11: Not supported
- Older browsers: May need polyfills

---

### 📱 Mobile Issues

**Touch Events Not Working**
- Check viewport meta tag in `index.html`
- Test responsive design in DevTools

**Layout Issues**
- Check Tailwind responsive classes
- Test different screen sizes
- Verify mobile-first approach

---

### 🔒 Security Issues

**API Key Exposed**
- Never commit `.env` to git
- Use `.gitignore` to exclude `.env`
- Rotate key if exposed

**CORS Errors**
- OpenAI API should work from browser
- Check API key is valid
- Verify request format

---

### 💡 Performance Issues

**Slow Loading**
- Check network tab for large files
- Optimize images
- Enable production build

**Memory Leaks**
- Check for unmounted component updates
- Clean up event listeners
- Clear old IndexedDB data

---

### 🆘 Still Having Issues?

1. **Check Console**: Look for error messages
2. **Clear Cache**: Browser and Vite cache
3. **Restart Server**: Stop and start dev server
4. **Reinstall**: Delete `node_modules` and reinstall
5. **Check Docs**: Read README.md and FEATURES.md

---

### 📞 Getting Help

**Before Asking for Help**:
- [ ] Checked this troubleshooting guide
- [ ] Looked at browser console errors
- [ ] Tried restarting dev server
- [ ] Verified all dependencies installed
- [ ] Checked file paths are correct

**Include in Bug Report**:
- Error message (full text)
- Browser and version
- Node.js version (`node --version`)
- Steps to reproduce
- Expected vs actual behavior

---

## Quick Fixes Checklist

- [ ] Restart dev server
- [ ] Clear browser cache
- [ ] Check console for errors
- [ ] Verify API key format
- [ ] Check file permissions
- [ ] Update dependencies
- [ ] Clear IndexedDB
- [ ] Try different browser
- [ ] Check internet connection
- [ ] Verify Node.js version (16+)

---

**Most issues can be resolved by restarting the dev server and clearing browser cache!** 🎉
