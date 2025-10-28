# 🚀 Google Gemini AI Setup Guide

## Quick Setup (5 Minutes)

### Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**
   - Go to: https://makersuite.google.com/app/apikey
   - Or: https://aistudio.google.com/app/apikey

2. **Sign In**
   - Use your Google account to sign in
   - Accept the terms and conditions if prompted

3. **Create API Key**
   - Click "Create API Key" button
   - Select "Create API key in new project" (or choose existing project)
   - Copy your API key (it starts with `AIza...`)

   ⚠️ **Important**: Keep your API key safe and don't share it publicly!

### Step 2: Configure Your Project

1. **Create Environment File**
   ```bash
   # Copy the example file
   cp .env.example .env
   ```

2. **Add Your API Key**
   Open `.env` file and add your key:
   ```env
   VITE_GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

3. **Restart Development Server**
   ```bash
   # Stop the server (Ctrl+C)
   # Start again
   pnpm dev
   ```

### Step 3: Test It Out!

1. **Open Builder**
   - Navigate to: http://localhost:5173/builder

2. **Upload a Document**
   - Upload your resume (PDF, DOCX, or Image)
   - Fill in any additional information

3. **Generate Portfolio**
   - Click "GENERATE WITH AI"
   - Watch as Gemini AI creates your content!
   - You'll see "Content enhanced with Gemini AI!" message

---

## Features Enabled with Gemini AI

### ✅ Smart Content Enhancement
- Analyzes your documents intelligently
- Creates compelling, professional descriptions
- Enhances work experience with achievements
- Generates project highlights

### ✅ Tone Customization
- **Professional**: Formal, business-focused language
- **Friendly**: Approachable, personable voice
- **Creative**: Bold, innovative expression

### ✅ Template-Aware Writing
- Content style matches your selected template
- Modern templates get clean, professional content
- Creative templates get bold, expressive writing
- Minimal templates get concise, elegant text

### ✅ Context Understanding
- Understands your industry and role
- Identifies key skills and technologies
- Recognizes achievements and impact
- Adapts writing style to your background

---

## Troubleshooting

### Issue: "Using demo content generation"

**Cause**: No API key configured or invalid key

**Solutions**:
1. Check `.env` file exists in project root
2. Verify `VITE_GEMINI_API_KEY` is spelled correctly (with VITE_ prefix!)
3. Make sure API key is valid (starts with `AIza`)
4. Restart dev server after adding/changing .env

### Issue: "Gemini AI failed, using fallback content"

**Cause**: API key invalid, quota exceeded, or network issue

**Solutions**:
1. **Check API Key**: Verify it's correct in Google AI Studio
2. **Check Quota**: Visit https://aistudio.google.com/app/apikey
   - Check your usage limits
   - Gemini has generous free tier
3. **Check Network**: Ensure internet connection is stable
4. **Check Browser Console**: Open DevTools (F12) for detailed error

### Issue: Environment variable not loading

**Cause**: Vite requires `VITE_` prefix for browser-accessible variables

**Solutions**:
1. Variable MUST start with `VITE_`: `VITE_GEMINI_API_KEY`
2. NOT: `GEMINI_API_KEY` or `REACT_APP_GEMINI_API_KEY`
3. Restart dev server after .env changes

### Issue: Still showing demo content

**Solutions**:
```bash
# 1. Check .env file
cat .env
# Should show: VITE_GEMINI_API_KEY=AIza...

# 2. Restart dev server
# Stop with Ctrl+C
pnpm dev

# 3. Clear browser cache
# Open DevTools (F12)
# Right-click refresh button → "Empty Cache and Hard Reload"
```

---

## API Usage & Limits

### Free Tier (Gemini 1.5 Flash)
- **Requests**: 15 requests per minute (RPM)
- **Tokens**: 1 million tokens per minute
- **Daily**: 1,500 requests per day
- **Cost**: FREE!

This is more than enough for:
- Building portfolios
- Testing the app
- Personal use
- Small projects

### Best Practices
1. **Don't Share API Keys**: Keep them private
2. **Monitor Usage**: Check usage in Google AI Studio
3. **Use .env Files**: Never commit API keys to Git
4. **Rate Limiting**: App handles this automatically

---

## Security Notes

### ⚠️ Frontend API Key Warning

**Current Setup**: The API key is used in the browser (client-side).

**Security Implications**:
- API key is visible in browser DevTools
- Anyone can see and potentially use your key
- Fine for development and personal use
- NOT recommended for production with sensitive data

### 🔒 Production Recommendations

For production deployment, consider:

1. **Backend Proxy**
   ```
   User → Your Backend → Gemini AI
   ```
   - API key stored on server
   - Not exposed to browser
   - Better security and control

2. **Environment Variables**
   - Use platform-specific env vars (Vercel, Netlify, etc.)
   - Never commit .env files to Git
   - Use different keys for dev/production

3. **Rate Limiting**
   - Implement your own rate limiting
   - Prevent abuse of your API key
   - Monitor usage regularly

4. **API Key Restrictions**
   - Set API key restrictions in Google Cloud Console
   - Limit to specific domains
   - Set usage quotas

---

## Testing Without API Key

### Demo Mode
The app works without an API key using:
- Mock content generation
- Sample portfolios
- Demo data

**Features in Demo Mode**:
- ✅ All templates work
- ✅ Document parsing works
- ✅ OCR works
- ✅ Editor works
- ⚠️ AI content is generic/demo

**To Enable Demo Mode**:
- Simply don't add VITE_GEMINI_API_KEY to .env
- Or remove it temporarily

---

## Advanced Configuration

### Using Different Models

Edit `src/utils/geminiAnalyzer.ts`:

```typescript
// For faster responses (default)
this.model = this.genAI.getGenerativeModel({ 
  model: 'gemini-1.5-flash' 
})

// For better quality (slower, uses more quota)
this.model = this.genAI.getGenerativeModel({ 
  model: 'gemini-1.5-pro' 
})
```

### Custom Prompts

Modify the `buildPrompt` method in `geminiAnalyzer.ts` to customize:
- Tone descriptions
- Content requirements
- Output format
- Writing style

---

## Resources

### Official Documentation
- **Google AI Studio**: https://aistudio.google.com
- **Gemini API Docs**: https://ai.google.dev/docs
- **API Reference**: https://ai.google.dev/api/rest

### Support
- **Google AI Forum**: https://discuss.ai.google.dev
- **Stack Overflow**: Tag `google-gemini`
- **GitHub Issues**: For app-specific issues

---

## FAQ

### Q: Is Gemini API free?
**A**: Yes! Generous free tier with 15 RPM and 1M tokens/minute.

### Q: Do I need a credit card?
**A**: No credit card required for the free tier.

### Q: Will my API key expire?
**A**: No, API keys don't expire unless you delete them.

### Q: Can I use multiple API keys?
**A**: Yes, but only one can be active in .env at a time.

### Q: What data does Gemini see?
**A**: Only the document text and information you upload. Google's privacy policy applies.

### Q: Can I use this commercially?
**A**: Check Google's Gemini API terms of service. Free tier is typically for testing/personal use.

### Q: What if I exceed the quota?
**A**: Requests will fail with quota error. App will fall back to demo content. Quota resets after time period.

---

## Next Steps

1. ✅ Get API key from Google AI Studio
2. ✅ Add to .env file
3. ✅ Restart dev server
4. ✅ Test with your documents
5. 🎉 Create amazing portfolios!

For more help, check:
- `NEW_FEATURES.md` - Overview of all new features
- `README.md` - General project documentation
- Google AI Studio dashboard for API key management

Happy building! 🚀

