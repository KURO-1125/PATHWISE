# PathWise Deployment Guide

This guide will help you deploy PathWise to production using free-tier services.

## 🚀 Quick Deployment Checklist

### 1. Supabase Setup (Database & Auth)

1. **Create Supabase Project**

   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose organization and set project name: `pathwise`
   - Set database password (save this!)
   - Wait for project creation (~2 minutes)

2. **Configure Database**

   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase-schema.sql`
   - Click "Run" to create tables and policies

3. **Get API Keys**

   - Go to Settings > API
   - Copy `Project URL` and `anon public` key
   - Save these for environment variables

4. **Configure Authentication**
   - Go to Authentication > Settings
   - Enable Email authentication
   - Optionally configure email templates

### 2. Hugging Face API Setup

1. **Create Account**

   - Go to [huggingface.co](https://huggingface.co)
   - Sign up for free account

2. **Get API Token**
   - Go to Settings > Access Tokens
   - Create new token with "Read" permissions
   - Copy the token (starts with `hf_`)

### 3. Vercel Deployment

1. **Prepare Repository**

   ```bash
   # Make sure your code is in a Git repository
   git add .
   git commit -m "Initial PathWise setup"
   git push origin main
   ```

2. **Deploy to Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect it's a Vite project

3. **Configure Environment Variables**
   In Vercel dashboard > Settings > Environment Variables, add:

   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_HUGGINGFACE_API_KEY=your_huggingface_token
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Your app will be live at `https://your-project.vercel.app`

## 🔧 Local Development Setup

1. **Clone and Install**

   ```bash
   git clone <your-repo>
   cd pathwise
   npm install --legacy-peer-deps
   ```

2. **Environment Variables**

   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🧪 Testing Your Deployment

### Test Authentication

1. Visit your deployed app
2. Click "Sign In" → "Sign up"
3. Create account with email/password
4. Verify you can sign in/out

### Test Roadmap Generation

1. Sign in to your app
2. Click "Create New Learning Path"
3. Enter a goal like "Learn React development"
4. Click "Generate Learning Path"
5. Verify roadmap appears with 5 steps

### Test Progress Tracking

1. On roadmap page, click circles to mark steps complete
2. Verify progress bar updates
3. Save the roadmap
4. Check dashboard shows saved roadmap

## 🔍 Troubleshooting

### Common Issues

**Build Fails on Vercel**

- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check for TypeScript errors

**Authentication Not Working**

- Verify Supabase URL and keys are correct
- Check if email auth is enabled in Supabase
- Ensure RLS policies are created

**API Calls Failing**

- Check environment variables are set in Vercel
- Verify Hugging Face API key is valid
- Check browser network tab for error details

**Database Errors**

- Ensure tables are created with correct schema
- Verify RLS policies are enabled
- Check user permissions in Supabase

### Debug Steps

1. **Check Vercel Function Logs**

   - Go to Vercel dashboard > Functions tab
   - Click on function to see logs
   - Look for error messages

2. **Check Browser Console**

   - Open browser dev tools
   - Look for JavaScript errors
   - Check network tab for failed requests

3. **Test API Endpoints**
   ```bash
   # Test roadmap generation
   curl -X POST https://your-app.vercel.app/api/generateRoadmap \
     -H "Content-Type: application/json" \
     -d '{"goal": "learn React"}'
   ```

## 📊 Monitoring & Analytics

### Vercel Analytics (Optional)

1. Go to Vercel dashboard > Analytics
2. Enable Web Analytics (free tier: 100k events/month)
3. Add analytics script to your app

### Supabase Monitoring

1. Monitor database usage in Supabase dashboard
2. Check API usage and limits
3. Set up alerts for quota limits

## 🔒 Security Considerations

### Environment Variables

- Never commit `.env` files to Git
- Use different keys for development/production
- Rotate API keys periodically

### Database Security

- RLS policies are enabled by default
- Users can only access their own data
- API keys have minimal required permissions

### API Rate Limits

- Hugging Face free tier: ~1000 requests/month
- Implement caching for repeated requests
- Consider upgrading for production use

## 📈 Scaling Considerations

### Free Tier Limits

- **Vercel**: 100GB bandwidth, 100 serverless functions
- **Supabase**: 500MB database, 2GB bandwidth
- **Hugging Face**: Limited API calls

### Upgrade Path

- Vercel Pro: $20/month for more bandwidth
- Supabase Pro: $25/month for larger database
- Hugging Face Pro: $9/month for more API calls

## 🎯 Production Optimizations

### Performance

- Enable Vercel Edge Functions for faster response
- Implement request caching
- Optimize bundle size with code splitting

### User Experience

- Add loading states for all async operations
- Implement error boundaries
- Add offline support with service workers

### SEO & Marketing

- Add meta tags and Open Graph data
- Implement sitemap.xml
- Set up Google Analytics

## 🆘 Getting Help

If you encounter issues:

1. Check this troubleshooting guide
2. Review Vercel/Supabase documentation
3. Check GitHub issues in the repository
4. Join the community Discord/Slack

## 🎉 Success!

Once deployed, your PathWise app should be:

- ✅ Accessible at your Vercel URL
- ✅ Allowing user registration/login
- ✅ Generating AI-powered learning roadmaps
- ✅ Saving user data securely
- ✅ Tracking learning progress

Share your deployed app and start helping people learn! 🚀
