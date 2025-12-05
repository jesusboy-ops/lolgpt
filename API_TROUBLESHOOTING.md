# API Troubleshooting Guide

## Common API Errors and Solutions

### ❌ Error: "Cannot read properties of undefined"

**Cause**: API response doesn't match expected structure

**Solutions**:
1. Check API key is valid
2. Verify OpenAI account has credits
3. Check API key permissions
4. Restart dev server after adding/changing API key

---

### ❌ Error: "400 Bad Request"

**Common Causes**:

#### For Chat API:
- Invalid message format
- Empty messages array
- Model not accessible with your API key

#### For Image API (DALL-E 3):
- **Most Common**: Using `n > 1` (DALL-E 3 only supports n=1)
- Prompt violates content policy
- Invalid size parameter
- Insufficient credits

**Solutions**:
```javascript
// ✅ Correct for DALL-E 3
{
  model: 'dall-e-3',
  prompt: 'your prompt',
  n: 1,  // Must be 1 for DALL-E 3
  size: '1024x1024'
}

// ❌ Wrong - will cause 400 error
{
  model: 'dall-e-3',
  n: 2,  // DALL-E 3 doesn't support multiple images
}
```

---

### ❌ Error: "401 Unauthorized"

**Cause**: Invalid or missing API key

**Solutions**:
1. Check `.env` file exists in `ai/` folder
2. Verify key format: `VITE_OPENAI_API_KEY=sk-...`
3. Ensure no extra spaces or quotes
4. Restart dev server after changes
5. Check key hasn't been revoked

**Verify your key**:
```bash
# In ai folder
cat .env
# Should show: VITE_OPENAI_API_KEY=sk-proj-...
```

---

### ❌ Error: "429 Rate Limit Exceeded"

**Cause**: Too many requests

**Solutions**:
1. Wait 60 seconds and try again
2. Check your rate limits: https://platform.openai.com/account/limits
3. Upgrade your OpenAI tier
4. Implement request throttling

---

### ❌ Error: "403 Forbidden"

**Causes**:
- API key doesn't have access to the model
- Account suspended
- Billing issue

**Solutions**:
1. Check account status: https://platform.openai.com/account
2. Verify billing: https://platform.openai.com/account/billing
3. Check model access permissions
4. Try using `gpt-3.5-turbo` instead of `gpt-4`

---

### ❌ Error: "Insufficient Credits"

**Cause**: No credits in OpenAI account

**Solutions**:
1. Add credits: https://platform.openai.com/account/billing
2. Set up auto-recharge
3. Check usage: https://platform.openai.com/usage

---

## Checking Your API Key

### Method 1: Use the Dashboard Status Indicator

The dashboard now shows an API key status indicator (desktop only). It will show:
- ✅ Green: API key is valid and working
- ❌ Red: API key is invalid or missing
- ⚠️ Yellow: Checking or connection error

### Method 2: Manual Test

Test your API key with curl:

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

If valid, you'll see a list of models. If invalid, you'll see an error.

### Method 3: Check in Browser Console

Open browser console (F12) and check for:
```javascript
console.log(import.meta.env.VITE_OPENAI_API_KEY)
```

Should show your API key (starts with `sk-`).

---

## Model-Specific Issues

### GPT-4 Access

**Error**: "Model not found" or "You don't have access"

**Solution**: 
- GPT-4 requires API access approval
- Use `gpt-3.5-turbo` instead (faster and cheaper)
- Apply for GPT-4 access: https://platform.openai.com/account/limits

**Change model in `src/api/openai.js`**:
```javascript
model: 'gpt-3.5-turbo'  // Instead of 'gpt-4'
```

### DALL-E 3 vs DALL-E 2

**DALL-E 3**:
- Only supports `n=1` (one image at a time)
- Higher quality
- More expensive ($0.04 per image)

**DALL-E 2**:
- Supports `n` up to 10
- Lower quality
- Cheaper ($0.02 per image)

**Switch to DALL-E 2** in `src/api/openai.js`:
```javascript
model: 'dall-e-2',
n: 4,  // Can generate multiple images
size: '1024x1024'
```

---

## Environment Variable Issues

### Not Loading

**Symptoms**: API key is undefined or empty

**Solutions**:

1. **Check file location**:
   ```
   ai/.env  ✅ Correct
   .env     ❌ Wrong (should be in ai folder)
   ```

2. **Check variable name**:
   ```
   VITE_OPENAI_API_KEY=...  ✅ Correct (starts with VITE_)
   OPENAI_API_KEY=...       ❌ Wrong (missing VITE_ prefix)
   ```

3. **Restart dev server**:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

4. **Check for quotes** (should NOT have quotes):
   ```
   VITE_OPENAI_API_KEY=sk-...  ✅ Correct
   VITE_OPENAI_API_KEY="sk-..." ❌ Wrong
   ```

---

## Network Issues

### CORS Errors

**Cause**: Browser blocking requests

**Solution**: OpenAI API should work from browser. If you see CORS errors:
1. Check you're using HTTPS in production
2. Verify API endpoint is correct
3. Check browser console for details

### Timeout Errors

**Cause**: Slow connection or large requests

**Solutions**:
1. Check internet connection
2. Try shorter prompts
3. Use faster models (gpt-3.5-turbo)
4. Increase timeout in fetch requests

---

## Debugging Steps

### 1. Check API Key Status
- Look at dashboard status indicator
- Verify key in `.env` file
- Test with curl command

### 2. Check Browser Console
- Open DevTools (F12)
- Look for error messages
- Check Network tab for API calls
- Verify API key is loaded

### 3. Check OpenAI Account
- Visit: https://platform.openai.com/account
- Verify billing: https://platform.openai.com/account/billing
- Check usage: https://platform.openai.com/usage
- Review limits: https://platform.openai.com/account/limits

### 4. Test with Simpler Request
Try the simplest possible request:
```javascript
// In browser console
fetch('https://api.openai.com/v1/models', {
  headers: {
    'Authorization': 'Bearer ' + import.meta.env.VITE_OPENAI_API_KEY
  }
}).then(r => r.json()).then(console.log)
```

---

## Quick Fixes

### ✅ Restart Dev Server
```bash
# Stop server (Ctrl+C in terminal)
npm run dev
```

### ✅ Use GPT-3.5 Instead of GPT-4
Edit `src/api/openai.js`:
```javascript
model: 'gpt-3.5-turbo'
```

### ✅ Use DALL-E 2 Instead of DALL-E 3
Edit `src/api/openai.js`:
```javascript
model: 'dall-e-2',
n: 1,
size: '512x512'  // Cheaper option
```

### ✅ Add Credits
https://platform.openai.com/account/billing

### ✅ Check API Status
https://status.openai.com

---

## Still Not Working?

1. **Verify API key is active**:
   - Go to: https://platform.openai.com/api-keys
   - Check key status
   - Create new key if needed

2. **Check account status**:
   - Ensure account is in good standing
   - Verify billing information
   - Check for any restrictions

3. **Try fallback mode**:
   - Remove API key temporarily
   - App will use simulated responses
   - Helps isolate if issue is with API or app

4. **Review error messages**:
   - Check browser console
   - Look at Network tab
   - Read full error message

---

## Getting Help

**Include in bug report**:
- Full error message
- Browser console logs
- Network tab screenshot
- API key status (don't share actual key!)
- OpenAI account tier
- Model being used

**Useful Links**:
- OpenAI Status: https://status.openai.com
- OpenAI Docs: https://platform.openai.com/docs
- OpenAI Community: https://community.openai.com
- Rate Limits: https://platform.openai.com/account/limits
