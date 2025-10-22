# DriveBridge Pre-Launch Deployment Guide

This guide will help you deploy your DriveBridge pre-launch page in under 30 minutes.

## 🚀 Quick Deployment Steps

### Step 1: Create GitHub Repository
```bash
# In your terminal, navigate to the drivebridge-prelaunch-setup folder
cd drivebridge-prelaunch-setup

# Initialize git repository
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: DriveBridge pre-launch page"

# Create repository on GitHub (replace with your username)
# Then add remote and push
git remote add origin https://github.com/YOUR_USERNAME/drivebridge-prelaunch.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project"
3. Import your `drivebridge-prelaunch` repository
4. Vercel will auto-detect it's a Vite project
5. Click "Deploy"

### Step 3: Configure Environment Variables
In Vercel dashboard:
1. Go to your project settings
2. Click "Environment Variables"
3. Add your webhook URL:
   ```
   Name: VITE_PRELAUNCH_WEBHOOK_URL
   Value: https://hook.integromat.com/your_webhook_id
   ```

### Step 4: Set Up Custom Domain
1. In Vercel project settings, go to "Domains"
2. Add your domain: `drivebridge.com`
3. Follow DNS configuration instructions
4. SSL certificate will be automatically provisioned

## 🔗 Webhook Setup Options

### Option A: Make.com (Recommended)
1. **Create Scenario**: New scenario in Make.com
2. **Add Webhook**: "Webhooks > Custom webhook" trigger
3. **Copy URL**: Add to Vercel environment variables
4. **Add Actions**:
   - Google Sheets (store leads)
   - Email notifications
   - CRM integration (HubSpot, Pipedrive)

### Option B: Zapier
1. **Create Zap**: "Webhooks by Zapier" trigger
2. **Choose "Catch Hook"**: Copy webhook URL
3. **Add Actions**: Email, Sheets, CRM, etc.

### Option C: Airtable + Make.com
1. **Create Airtable Base**: For lead storage
2. **Make.com Scenario**: Webhook → Airtable
3. **Add Notifications**: Email alerts for new signups

## 📊 Analytics Setup

### Google Analytics 4
1. Create GA4 property
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to Vercel environment variables:
   ```
   VITE_GA_TRACKING_ID=G-XXXXXXXXXX
   ```

### Plausible Analytics (Privacy-focused)
1. Add domain to Plausible
2. Add environment variable:
   ```
   VITE_PLAUSIBLE_DOMAIN=drivebridge.com
   ```

## 🎯 Marketing Setup

### Social Media Meta Tags
The page includes Open Graph and Twitter Card meta tags. Update the image URLs in `index.html`:
```html
<meta property="og:image" content="https://drivebridge.com/og-image.jpg" />
```

### Structured Data
JSON-LD structured data is included for better SEO. Update the organization details in `index.html`.

## 📈 Performance Optimization

### Image Optimization
Add optimized images to the `public/` folder:
- `drivebridge-logo.png` (favicon)
- `og-image.jpg` (social sharing, 1200x630px)
- `hero-background.jpg` (optional hero background)

### CDN Configuration
Vercel automatically provides global CDN. For additional optimization:
1. Enable Vercel Analytics
2. Set up Vercel Speed Insights
3. Configure caching headers (already in `vercel.json`)

## 🔒 Security Checklist

- ✅ CSP headers configured
- ✅ XSS protection enabled
- ✅ HTTPS enforced
- ✅ Form validation
- ✅ No sensitive data exposure

## 📱 Testing Checklist

### Before Going Live
- [ ] Test form submission
- [ ] Verify webhook integration
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Validate SEO meta tags
- [ ] Confirm analytics tracking

### Performance Testing
- [ ] Lighthouse audit (aim for 95+ scores)
- [ ] Test on slow 3G connection
- [ ] Verify image optimization
- [ ] Check bundle size (<200KB)

## 🚨 Troubleshooting

### Common Issues

**Form not submitting**
- Check webhook URL format
- Verify CORS settings
- Test in development mode first

**Images not loading**
- Ensure images are in `public/` folder
- Check file paths and names
- Verify image formats (PNG, JPG, WebP)

**Styling issues**
- Clear browser cache
- Check Tailwind CSS build
- Verify responsive breakpoints

### Debug Mode
Enable debug logging:
```bash
VITE_DEV_MODE=true
```

## 📞 Support

### Pre-Launch Checklist
1. ✅ Repository created and pushed
2. ✅ Vercel deployment successful
3. ✅ Custom domain configured
4. ✅ Webhook integration tested
5. ✅ Analytics tracking verified
6. ✅ Mobile responsiveness confirmed
7. ✅ Performance optimized
8. ✅ SEO meta tags validated

### Launch Day
1. **Announce on social media**
2. **Send to email list**
3. **Share with industry contacts**
4. **Monitor analytics and signups**
5. **Respond to feedback quickly**

---

**Your pre-launch page is ready to collect leads and build anticipation for DriveBridge! 🎉**

Need help? Check the main README.md or contact the development team.
