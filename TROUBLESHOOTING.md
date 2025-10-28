# Troubleshooting AI Auto-Fill

## Issue: AI Analysis Failing on Resume Upload

### Problem
When uploading a resume file, the AI analysis fails with an error.

### Root Cause
The code was using the **older SDK** (`@google/generative-ai`) which doesn't support the `gemini-2.5-flash` model. The newer model names are only available in the **unified SDK** (`@google/genai`).

### Solution Applied ✅
1. **Updated SDK Import**: Changed from `GoogleGenerativeAI` to `GoogleGenAI`
2. **Updated API Calls**: Modified to use the new `ai.models.generateContent()` syntax
3. **Fixed Response Handling**: Updated to use `result.text` instead of `result.response.text()`
4. **Added Type Safety**: Added null checks for TypeScript safety

### Code Changes
```typescript
// Before (OLD SDK):
import { GoogleGenerativeAI } from '@google/generative-ai'
this.genAI = new GoogleGenerativeAI(apiKey)
this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

// After (NEW SDK):
import { GoogleGenAI } from '@google/genai'
this.ai = new GoogleGenAI({ apiKey })
this.model = 'gemini-2.5-flash'
```

### How to Test

1. **Restart Your Dev Server** (IMPORTANT!)
   ```bash
   # Stop current server (Ctrl+C)
   pnpm dev
   ```

2. **Navigate to Builder**
   - Go to `http://localhost:5173/builder` (or your dev URL)

3. **Upload a Resume**
   - Click or drag a resume file (PDF, DOC, DOCX, or TXT)
   - Watch for the AI analysis loading indicator
   - Form fields should auto-fill within 2-5 seconds

4. **Check Console**
   - Open browser DevTools (F12)
   - You should see:
     ```
     Parsing resume with Gemini 2.5 Flash...
     Gemini AI resume parsing completed
     Resume analyzed! Form fields auto-filled.
     ```

### Common Issues & Fixes

#### Issue 1: Environment Variable Not Loading
**Symptom**: API key is undefined or empty
**Fix**: 
1. Ensure `.env` file exists in project root
2. Restart dev server (`pnpm dev`)
3. Vite only loads .env on startup, not hot-reload

#### Issue 2: CORS Errors
**Symptom**: Network errors in console
**Fix**: Gemini API should work from localhost, but if issues persist, check API key permissions

#### Issue 3: Invalid API Key
**Symptom**: 401 Unauthorized error
**Fix**: 
1. Verify API key in `.env` file
2. Get a new key from: https://makersuite.google.com/app/apikey
3. Ensure key has Gemini API access enabled

#### Issue 4: Model Not Found
**Symptom**: "Model not found" error
**Fix**: 
- Ensure using `@google/genai` SDK (not the old `@google/generative-ai`)
- Model name must be exactly `gemini-2.5-flash`

#### Issue 5: JSON Parsing Errors
**Symptom**: "No valid JSON found" error
**Fix**: 
- This is a Gemini response formatting issue
- The code has fallback to use basic document parsing
- Usually resolves on retry

### Debugging Tips

1. **Check Network Tab**
   - Look for requests to `generativelanguage.googleapis.com`
   - Check response status (should be 200)

2. **Console Logs**
   ```javascript
   // Look for these logs:
   "Analyzing resume with AI..."
   "Parsing resume with Gemini 2.5 Flash..."
   "Gemini AI resume parsing completed"
   ```

3. **Test with Simple Resume**
   - Try a plain text file first
   - Should parse faster and more reliably

4. **API Key Test**
   ```javascript
   // In browser console:
   console.log(import.meta.env.VITE_GEMINI_API_KEY)
   // Should show your API key
   ```

### Expected Behavior

**Successful Flow:**
1. User uploads resume
2. Toast: "Analyzing resume with AI..." (loading)
3. Console: "Parsing resume with Gemini 2.5 Flash..."
4. AI processes (2-5 seconds)
5. Console: "Gemini AI resume parsing completed"
6. Toast: "Resume analyzed! Form fields auto-filled." (success)
7. All form fields populated with extracted data
8. Green success banner appears

**Error Flow:**
1. If AI fails, shows: "AI analysis failed. You can still fill manually."
2. Fallback: Uses basic document parsing (name, email, phone)
3. User can manually fill remaining fields

### Performance

- **Average Time**: 2-5 seconds
- **Supported Files**: PDF, DOC, DOCX, TXT
- **Max File Size**: 10MB
- **Token Usage**: ~1000-3000 tokens per resume
- **Rate Limits**: Depends on API tier

### Support

If issues persist:
1. Check browser console for errors
2. Verify `.env` configuration
3. Test API key with a simple curl request
4. Ensure dev server was restarted after .env changes

