# 🚀 Deploy LoLGPT in 5 Minutes

Quick deployment guide to get your app live on Vercel!

---

## ⚡ Quick Start

### 1. Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit"

# Create GitHub repo and push
git remote add origin https://github.com/yourusername/lolgpt.git
git push -u origin main
```

### 2. Deploy to Vercel

**Visit**: https://vercel.com/new

1. Click "Import Project"
2. Select your GitHub repo
3. Configure:
   - Root Directory: `ai`
   - Framework: Vite
4. Add Environment Variables:
   ```
   VITE_OPENAI_API_KEY=your_key
   VITE_HUGGINGFACE_API_KEY=your_key
   ```
5. Click "Deploy"
6. Done! 🎉

---

## 🔑 Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

| Variable | Value | Required |
|----------|-------|----------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key | Optional |
| `VITE_HUGGINGFACE_API_KEY` | Your HF API key | Optional |

**Note**: App works without keys (simulated mode)

---

## ✅ What's Included

Your deployment includes:

- ✅ **Serverless Function** for Hugging Face API (no CORS issues)
- ✅ **Automatic HTTPS** (free SSL certificate)
- ✅ **Global CDN** (fast worldwide)
- ✅ **Auto-deploy** on git push
- ✅ **Preview URLs** for branches
- ✅ **Zero configuration** needed

---

## 🌐 Your Live URLs

After deployment:

- **Production**: `https://your-project.vercel.app`
- **Preview**: `https://your-project-git-branch.vercel.app`
- **Custom Domain**: Configure in Vercel settings

---

## 📱 Test Your Deployment

1. Visit your Vercel URL
2. Try all modules:
   - Chat (with both providers)
   - Image generation
   - PDF upload
   - Voice recording
3. Check mobile responsiveness
4. Test dark mode

---

## 🔄 Update Your App

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Vercel auto-deploys in 2-3 minutes!
```

---

## 🆘 Issues?

### Build Failed
- Check Vercel build logs
- Ensure all dependencies in package.json
- Test build locally: `npm run build`

### API Not Working
- Verify environment variables are set
- Check Vercel Function logs
- Test API keys locally first

### 404 Errors
- Check `vercel.json` is in `ai/` folder
- Verify rewrites configuration
- Clear Vercel cache and redeploy

---

## 💡 Pro Tips

1. **Use Preview Deployments**: Test changes before production
2. **Monitor Analytics**: Check Vercel dashboard for traffic
3. **Set Up Alerts**: Get notified of deployment failures
4. **Custom Domain**: Add your own domain for free
5. **Team Collaboration**: Invite team members

---

## 📚 Full Documentation

For detailed guides, see:
- `VERCEL_DEPLOYMENT.md` - Complete deployment guide
- `DEPLOYMENT.md` - Multi-platform deployment
- `TROUBLESHOOTING.md` - Common issues

---

## 🎉 That's It!

Your LoLGPT app is now live and accessible worldwide!

**Share it**: `https://your-project.vercel.app`

---

**Need help?** Check the docs or Vercel support!
