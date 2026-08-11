# 🚀 Vercel Deployment Guide for RetailFlow

Complete step-by-step instructions to deploy RetailFlow to Vercel.

## Why Vercel?

RetailFlow is built with Next.js, and Vercel is the **optimal deployment platform**:
- ✅ Zero configuration needed
- ✅ Automatic HTTPS and CDN
- ✅ Serverless functions (API routes)
- ✅ Real-time logs and analytics
- ✅ Automatic deployments on git push
- ✅ Environment variable management
- ✅ Preview deployments for PRs
- ✅ Global edge network

---

## Prerequisites

1. **GitHub Account** - Required for connecting your repository
2. **Node.js 18+** - For local development and testing
3. **Git** - For version control
4. **Vercel Account** - Free tier is sufficient for getting started

---

## Step 1: Prepare Your Project

### 1.1 Install Dependencies

```bash
npm install
```

### 1.2 Run Locally to Verify

```bash
npm run dev
```

Visit `http://localhost:3000` and confirm everything works.

### 1.3 Build and Test Production Build

```bash
npm run build
npm run start
```

This ensures there are no build errors before deploying.

### 1.4 Run TypeScript and Linting Checks

```bash
npm run type-check
npm run lint
```

Fix any errors before proceeding.

---

## Step 2: Push to GitHub

### 2.1 Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: RetailFlow SaaS dashboard"
```

### 2.2 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository: `retailflow`
3. Choose "Public" or "Private" (doesn't affect Vercel deployment)
4. Don't initialize with README (we have one)

### 2.3 Push to GitHub

```bash
git remote add origin https://github.com/your-username/retailflow.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

#### 3A.1 Sign Up / Log In

1. Visit [vercel.com](https://vercel.com)
2. Click "Sign up" or log in with GitHub
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account

#### 3A.2 Create New Project

1. Click "New Project" on your Vercel dashboard
2. Select "Import Git Repository"
3. Find and select your `retailflow` repository
4. Click "Import"

#### 3A.3 Configure Project

Vercel will auto-detect Next.js. Review settings:

- **Framework Preset**: Next.js ✓ (auto-detected)
- **Root Directory**: `./` (already correct)
- **Build Command**: `npm run build` ✓
- **Install Command**: `npm install` ✓
- **Environment Variables**: (optional, can skip for now)

#### 3A.4 Deploy

1. Click "Deploy"
2. Wait for build to complete (usually 2-3 minutes)
3. Get your deployment URL! 🎉

---

### Option B: Using Vercel CLI

#### 3B.1 Install Vercel CLI

```bash
npm i -g vercel
```

#### 3B.2 Deploy

```bash
vercel
```

#### 3B.3 Answer Prompts

```
? Set up and deploy? Yes
? Which scope? (select your account)
? Link to existing project? No
? What's your project's name? retailflow
? In which directory is your code? ./
? Want to modify these settings? No
```

#### 3B.4 Done!

Vercel will build and deploy your project. You'll get a URL like:
```
✓ Deployed to https://retailflow-abc123.vercel.app
```

---

## Step 4: Configure Custom Domain (Optional)

### 4.1 Connect Your Domain

1. Go to your Vercel dashboard
2. Click your project name
3. Go to "Settings" → "Domains"
4. Click "Add Domain"
5. Enter your domain (e.g., `retailflow.com`)

### 4.2 Update DNS Records

Vercel will provide DNS instructions. For most registrars:

**Option 1: CNAME (Easiest)**
- Point your subdomain (e.g., `www`) CNAME to `cname.vercel-dns.com`

**Option 2: Nameservers**
- Update your domain nameservers to Vercel's nameservers
- Vercel will provide the exact values

### 4.3 Verify Domain

1. Wait for DNS propagation (can take up to 24 hours, usually 5-30 minutes)
2. Vercel will automatically verify when DNS is active
3. HTTPS certificate will be issued automatically

---

## Step 5: Set Up Environment Variables

### 5.1 For Production

1. Go to your Vercel project
2. Settings → Environment Variables
3. Add variables:

```
Key: NEXT_PUBLIC_APP_URL
Value: https://your-domain.com

Key: NEXT_PUBLIC_APP_NAME
Value: RetailFlow
```

### 5.2 For Different Environments

You can set variables for:
- **Production** - deployed to main domain
- **Preview** - preview deployments for PRs
- **Development** - local development

---

## Step 6: Enable Auto-Deployments

### 6.1 Git Integration

By default, Vercel auto-deploys when you push to `main`:

```bash
git push origin main
# Automatic deployment triggered!
```

### 6.2 Preview Deployments

When you create a Pull Request, Vercel automatically creates a preview deployment:

```bash
git checkout -b feature/new-feature
# Make changes
git push origin feature/new-feature
# Create PR on GitHub
# Vercel creates preview URL automatically
```

---

## Step 7: Monitoring & Analytics

### 7.1 Vercel Analytics

1. Go to your project
2. Click "Analytics" tab
3. View:
   - Page performance
   - Core Web Vitals
   - Real User Monitoring (RUM)

### 7.2 Vercel Logs

1. Go to "Deployments" tab
2. Click on a deployment
3. View build logs and runtime logs

### 7.3 Enable Web Analytics

1. Settings → Analytics
2. Toggle "Web Analytics"
3. Add this to your app (already configured if using `next/script`)

---

## Step 8: Continuous Integration & Deployment

### 8.1 Automated Testing (Optional)

Add a GitHub Actions workflow to run tests before deploying:

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
```

### 8.2 Deployment Status Checks

Vercel automatically adds status checks to PRs:
- ✅ Deploy preview ready
- ✅ Production deployment ready

---

## Troubleshooting

### Build Fails on Vercel

**Error: "Cannot find module"**
- Solution: Run `npm install` locally and check imports

**Error: "Type error"**
- Solution: Run `npm run type-check` locally
- Fix TypeScript errors before pushing

**Error: "Out of memory"**
- Solution: Increase memory in `vercel.json` function settings

### Deployment Stuck

**Issue: Build taking too long**
- Solution: Check build logs under "Deployments"
- Optimize large files
- Split code into smaller chunks

**Issue: Timeout errors**
- Solution: Increase timeout in `vercel.json`:
```json
{
  "functions": {
    "api/**/*.ts": {
      "maxDuration": 300
    }
  }
}
```

### Environment Variables Not Working

```bash
# Pull environment variables from Vercel
vercel env pull

# Check .env.local was created
cat .env.local
```

### Custom Domain Not Working

1. Check DNS records are correct
2. Wait up to 48 hours for propagation
3. Clear browser cache and try incognito
4. Use `nslookup` to verify DNS:
```bash
nslookup your-domain.com
```

---

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test dark mode toggle
- [ ] Test responsive design on mobile
- [ ] Test forms and interactions
- [ ] Check Console for errors (F12)
- [ ] Verify Analytics working
- [ ] Set up monitoring/alerts
- [ ] Configure GitHub branch protection
- [ ] Set up staging environment (optional)
- [ ] Backup database (if applicable)

---

## Performance Optimization

### 8.1 Vercel Performance Insights

1. Go to your project dashboard
2. Click "Analytics"
3. View Core Web Vitals:
   - **LCP** (Largest Contentful Paint) - < 2.5s
   - **FID** (First Input Delay) - < 100ms
   - **CLS** (Cumulative Layout Shift) - < 0.1

### 8.2 Optimize Images

RetailFlow uses Next.js Image component (already optimized).

For external images, consider:
- WebP format
- Responsive image sizes
- Lazy loading

### 8.3 Bundle Analysis

```bash
npm install --save-dev @next/bundle-analyzer
```

Add to `next.config.ts`:
```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
module.exports = withBundleAnalyzer(nextConfig)
```

Run: `ANALYZE=true npm run build`

---

## Scaling & Advanced Configuration

### 10.1 Global Edge Network

Vercel automatically uses edge network for:
- Static asset serving
- API requests (with edge middleware)
- Image optimization

### 10.2 Database Connections

If adding a database:

```bash
# For PostgreSQL
npm install postgres

# Store connection string in environment variables
# POSTGRES_URL=postgresql://...
```

### 10.3 Environment-Specific Configuration

Create `lib/config.ts`:

```typescript
export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'RetailFlow',
};
```

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Community Discord**: https://discord.gg/vercel
- **Status Page**: https://www.vercelstatus.com

---

## Advanced: GitHub Actions with Vercel

Create custom deployment workflow (`.github/workflows/deploy.yml`):

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  Deploy-Production:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          production: true
```

Get tokens from: **Vercel Dashboard → Settings → Tokens**

---

## Summary

You've successfully:
1. ✅ Prepared your Next.js project
2. ✅ Pushed to GitHub
3. ✅ Deployed to Vercel with 1-click
4. ✅ Set up custom domain (optional)
5. ✅ Configured environment variables
6. ✅ Enabled automatic deployments
7. ✅ Monitored performance
8. ✅ Ready for production! 🚀

**Your RetailFlow dashboard is now live and ready to help retailers optimize their inventory!**

---

For questions or issues:
- Check Vercel logs
- Review error messages
- Contact Vercel support
- Visit community forums

**Happy deploying! 🎉**
