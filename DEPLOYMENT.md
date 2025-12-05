# LoLGPT - Deployment Guide

## 🚀 Deploying Your App

This guide covers deploying LoLGPT to various platforms.

---

## 📦 Building for Production

### 1. Build the App

```bash
cd ai
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 2. Preview Production Build

```bash
npm run preview
```

Test the production build locally before deploying.

---

## 🌐 Deployment Platforms

### Vercel (Recommended)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Free tier available

**Steps**:
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   cd ai
   vercel
   ```

3. Follow prompts and deploy!

**Or use Vercel Dashboard**:
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Vercel auto-detects Vite
4. Deploy!

**Environment Variables**:
- Add `VITE_OPENAI_API_KEY` in Vercel dashboard
- Settings → Environment Variables

---

### Netlify

**Steps**:
1. Install Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   cd ai
   npm run build
   netlify deploy --prod --dir=dist
   ```

**Or use Netlify Dashboard**:
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop `dist` folder
3. Done!

**Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### GitHub Pages

**Steps**:
1. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repo settings

---

### Cloudflare Pages

**Steps**:
1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your Git repository
3. Configure build:
   - Build command: `npm run build`
   - Build output: `dist`
4. Deploy!

**Environment Variables**:
- Add in Cloudflare Pages dashboard
- Settings → Environment Variables

---

### Firebase Hosting

**Steps**:
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login:
   ```bash
   firebase login
   ```

3. Initialize:
   ```bash
   firebase init hosting
   ```

4. Configure:
   - Public directory: `dist`
   - Single-page app: Yes
   - GitHub deploys: Optional

5. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

---

### AWS S3 + CloudFront

**Steps**:
1. Build the app:
   ```bash
   npm run build
   ```

2. Create S3 bucket:
   - Enable static website hosting
   - Set index document: `index.html`
   - Set error document: `index.html`

3. Upload `dist/` contents to S3

4. Create CloudFront distribution:
   - Origin: Your S3 bucket
   - Default root object: `index.html`
   - Custom error response: 404 → /index.html

5. Update DNS to point to CloudFront

---

### Docker

**Dockerfile**:
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf**:
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Build and run**:
```bash
docker build -t lolgpt .
docker run -p 80:80 lolgpt
```

---

## 🔐 Environment Variables

### Production Setup

**Never commit API keys!**

**Option 1: Platform Environment Variables**
- Add `VITE_OPENAI_API_KEY` in platform dashboard
- Vercel, Netlify, Cloudflare all support this

**Option 2: Build-time Variables**
```bash
VITE_OPENAI_API_KEY=your_key npm run build
```

**Option 3: Runtime Configuration**
- Use a backend proxy for API calls
- Keep keys server-side only

---

## 🔒 Security Best Practices

### API Key Protection

**⚠️ Important**: Exposing API keys in frontend is risky!

**Recommended Approach**:
1. Create a backend API proxy
2. Store API key server-side
3. Frontend calls your backend
4. Backend calls OpenAI

**Example Backend (Node.js/Express)**:
```js
app.post('/api/chat', async (req, res) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.json(data);
});
```

### CORS Configuration

If using backend proxy, configure CORS:
```js
app.use(cors({
  origin: 'https://your-domain.com',
  credentials: true,
}));
```

---

## 📊 Performance Optimization

### Before Deploying

**1. Optimize Images**
- Compress images
- Use WebP format
- Lazy load images

**2. Code Splitting**
```jsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));

<Suspense fallback={<Loader />}>
  <Dashboard />
</Suspense>
```

**3. Bundle Analysis**
```bash
npm install --save-dev rollup-plugin-visualizer
```

Add to `vite.config.js`:
```js
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: true })
  ],
});
```

**4. Enable Compression**
- Most platforms enable gzip/brotli automatically
- Verify in Network tab (Content-Encoding header)

---

## 🌍 Custom Domain

### Vercel
1. Go to project settings
2. Domains → Add domain
3. Follow DNS configuration

### Netlify
1. Domain settings → Add custom domain
2. Configure DNS records

### Cloudflare Pages
1. Custom domains → Set up domain
2. Automatic HTTPS

---

## 📈 Monitoring

### Analytics

**Google Analytics**:
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

**Vercel Analytics**:
```bash
npm install @vercel/analytics
```

```jsx
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

---

## 🔄 CI/CD

### GitHub Actions

**.github/workflows/deploy.yml**:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: cd ai && npm ci
      - run: cd ai && npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./ai/dist
```

---

## ✅ Pre-Deployment Checklist

- [ ] Build succeeds without errors
- [ ] All features work in production build
- [ ] Environment variables configured
- [ ] API keys secured (not in frontend)
- [ ] Custom domain configured (optional)
- [ ] HTTPS enabled
- [ ] Analytics setup (optional)
- [ ] Error tracking setup (optional)
- [ ] Performance optimized
- [ ] SEO meta tags added
- [ ] Favicon updated
- [ ] 404 page configured
- [ ] Mobile responsive tested
- [ ] Cross-browser tested
- [ ] Lighthouse score checked

---

## 🎯 Post-Deployment

### Test Your Deployment

1. **Functionality**: Test all modules
2. **Performance**: Run Lighthouse audit
3. **Mobile**: Test on real devices
4. **Security**: Check HTTPS, headers
5. **SEO**: Verify meta tags, sitemap

### Monitor

- Check error logs
- Monitor API usage
- Track user analytics
- Review performance metrics

---

## 🆘 Deployment Issues

**Build Fails**:
- Check Node.js version (16+)
- Clear cache: `rm -rf node_modules dist`
- Reinstall: `npm install`

**404 on Refresh**:
- Configure SPA redirects
- All routes should serve `index.html`

**Environment Variables Not Working**:
- Must start with `VITE_`
- Rebuild after adding variables
- Check platform documentation

**Slow Loading**:
- Enable compression
- Use CDN
- Optimize bundle size
- Lazy load components

---

## 📚 Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages)

---

**Your app is ready to deploy! Choose a platform and go live! 🚀**
