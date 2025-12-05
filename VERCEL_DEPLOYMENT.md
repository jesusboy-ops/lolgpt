# 🚀 Deploy LoLGPT to Vercel

Complete guide to deploy your LoLGPT app to Vercel for free!

---

## ✅ Prerequisites

- GitHub account
- Vercel account (free) - Sign up at https://vercel.com
- Your code pushed to GitHub

---

## 📦 Step 1: Prepare Your Repository

### 1.1 Create .gitignore (if not exists)

Make sure these are in your `.gitignore`:

```
node_modules
dist
.env
.env.local
.vercel
```

### 1.2 Commit Your Code

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

---

## 🌐 Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**: https://vercel.com/new

2. **Import Git Repository**:
   - Click "Add New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `ai` (if your code is in ai folder)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Add Environment Variables**:
   Click "Environment Variables" and add:
   
   ```
   VITE_OPENAI_API_KEY=your_openai_key_here
   VITE_HUGGINGFACE_API_KEY=your_huggingface_key_here
   ```

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your app will be live! 🎉

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   cd ai
   vercel
   ```

4. **Follow prompts**:
   - Set up and deploy? Yes
   - Which scope? Your account
   - Link to existing project? No
   - Project name? lolgpt (or your choice)
   - Directory? ./
   - Override settings? No

5. **Add Environment Variables**:
   ```bash
   vercel env add VITE_OPENAI_API_KEY
   vercel env add VITE_HUGGINGFACE_API_KEY
   ```

6. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

---

## 🔧 Step 3: Configure Custom Domain (Optional)

1. **Go to Project Settings** in Vercel Dashboard

2. **Domains** → Add Domain

3. **Enter your domain**: `yourdomain.com`

4. **Configure DNS**:
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or use Vercel nameservers

5. **Wait for DNS propagation** (5-30 minutes)

---

## 🔐 Step 4: Secure Your API Keys

### Important Security Notes:

⚠️ **API keys in frontend are visible to users!**

For production, consider:

1. **Use Vercel Environment Variables**:
   - Keys are injected at build time
   - Not exposed in client code
   - But still visible in browser

2. **Better: Use Serverless Functions**:
   - Keep keys server-side only
   - Already configured for Hugging Face
   - For OpenAI, create similar proxy

### Create OpenAI Proxy (Recommended):

Create `ai/api/openai-proxy.js`:

```javascript
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

Then update environment variables:
- Remove `VITE_` prefix for server-side keys
- Add `OPENAI_API_KEY` (without VITE_)
- Add `HUGGINGFACE_API_KEY` (without VITE_)

---

## 📊 Step 5: Monitor Your Deployment

### Vercel Dashboard Features:

1. **Analytics**: View traffic and performance
2. **Logs**: Debug issues in real-time
3. **Deployments**: See all deployment history
4. **Environment Variables**: Manage secrets
5. **Domains**: Configure custom domains

### Check Deployment Status:

- **URL**: `https://your-project.vercel.app`
- **Status**: Green = Live, Red = Failed
- **Logs**: Click deployment → View Function Logs

---

## 🔄 Step 6: Continuous Deployment

Vercel automatically deploys when you push to GitHub:

1. **Make changes** to your code
2. **Commit and push**:
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```
3. **Vercel auto-deploys** (2-3 minutes)
4. **Check deployment** in Vercel dashboard

### Preview Deployments:

- Every branch gets a preview URL
- Test before merging to main
- Share with team for review

---

## 🐛 Troubleshooting

### Build Fails

**Check build logs** in Vercel dashboard:

1. Click failed deployment
2. View build logs
3. Fix errors locally
4. Push again

**Common issues**:
- Missing dependencies: `npm install`
- TypeScript errors: Fix type issues
- Environment variables: Check they're set

### API Not Working

**Check Function Logs**:

1. Go to deployment
2. Click "Functions"
3. View logs for errors

**Common issues**:
- API keys not set
- CORS errors (should be handled by proxy)
- Rate limits exceeded

### Slow Loading

**Optimize**:

1. Enable compression (automatic on Vercel)
2. Use image optimization
3. Code splitting (already configured)
4. Check bundle size: `npm run build`

---

## 💰 Pricing

### Vercel Free Tier:

- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Serverless functions
- ✅ Automatic HTTPS
- ✅ Custom domains
- ✅ Preview deployments

### When to Upgrade:

- Need more bandwidth (>100GB/month)
- Team collaboration features
- Advanced analytics
- Priority support

**Pro Plan**: $20/month per user

---

## 🎯 Post-Deployment Checklist

- [ ] App loads successfully
- [ ] All modules work (Chat, Image, PDF, Voice)
- [ ] API keys are working
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled
- [ ] Error tracking setup

---

## 🔗 Useful Links

- **Vercel Docs**: https://vercel.com/docs
- **Vite Deployment**: https://vitejs.dev/guide/static-deploy.html
- **Vercel CLI**: https://vercel.com/docs/cli
- **Environment Variables**: https://vercel.com/docs/environment-variables
- **Serverless Functions**: https://vercel.com/docs/functions

---

## 🎉 You're Live!

Your LoLGPT app is now deployed and accessible worldwide!

**Share your app**:
- URL: `https://your-project.vercel.app`
- Custom domain: `https://yourdomain.com`

**Next steps**:
- Share with friends
- Add more features
- Monitor usage
- Collect feedback

---

## 📝 Quick Deploy Commands

```bash
# First time setup
npm install -g vercel
vercel login
cd ai
vercel

# Update deployment
git add .
git commit -m "Update"
git push origin main
# Vercel auto-deploys!

# Manual deploy
vercel --prod

# Check status
vercel ls

# View logs
vercel logs
```

---

**Congratulations! Your AI app is live! 🚀**
