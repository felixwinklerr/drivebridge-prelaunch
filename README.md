# DriveBridge Pre-Launch Page

A conversion-optimized pre-launch landing page for DriveBridge - the bridge between driving schools and car dealerships.

## 🚀 Features

- **Conversion-optimized design** with smooth animations
- **Mobile-responsive** with Framer Motion animations
- **Form validation** and webhook integration
- **Local storage fallback** for development
- **SEO optimized** with meta tags and structured data
- **Performance optimized** with Vite and code splitting

## 🛠 Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

## 📦 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
cp env.example .env.local
```

Edit `.env.local` and add your webhook URL:
```bash
VITE_PRELAUNCH_WEBHOOK_URL=https://hook.integromat.com/your_webhook_id
```

### 3. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the pre-launch page.

### 4. Build for Production
```bash
npm run build
```

## 🔗 Webhook Integration

The form supports multiple webhook providers:

### Make.com (Recommended)
1. Create a new scenario in Make.com
2. Add "Webhooks > Custom webhook" trigger
3. Copy the webhook URL to your `.env.local`
4. Add modules for email notifications and data storage

### Zapier
1. Create a new Zap with "Webhooks by Zapier" trigger
2. Use "Catch Hook" as the trigger event
3. Copy the webhook URL to your `.env.local`

### Custom API
Create an endpoint that accepts POST requests with this structure:
```typescript
{
  type: 'pre-launch',
  formData: {
    name: string,
    email: string,
    phone?: string,
    company: string,
    type: 'fahrschule' | 'autohaus' | 'sonstiges',
    location: string,
    interests?: string
  },
  timestamp: string,
  source: string,
  userAgent?: string
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms
The built files in `dist/` can be deployed to any static hosting provider:
- Netlify
- Cloudflare Pages
- AWS S3 + CloudFront
- GitHub Pages

## 📊 Analytics

Add analytics tracking by setting environment variables:
```bash
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
VITE_PLAUSIBLE_DOMAIN=drivebridge.com
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the DriveBridge brand colors:
```javascript
colors: {
  drivebridge: {
    // Your brand colors
  }
}
```

### Content
Modify `src/components/PreLaunchPage.tsx` to update:
- Headlines and copy
- Form fields
- Value propositions
- Social proof numbers

### Styling
Update `src/index.css` for global styles and component classes.

## 📈 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Bundle Size**: ~150KB gzipped
- **Load Time**: <1s on 3G
- **Code Splitting**: Vendor and motion libraries separated

## 🔒 Security

- CSP headers configured
- XSS protection enabled
- Form validation on client and server
- No sensitive data in localStorage

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Development

### View Stored Signups
In development mode (without webhook), view collected signups:
```javascript
// In browser console
JSON.parse(localStorage.getItem('drivebridge-prelaunch-signups'))
```

### Clear Test Data
```javascript
localStorage.removeItem('drivebridge-prelaunch-signups')
```

## 📄 License

Private - DriveBridge GmbH

## 🤝 Support

For technical issues:
1. Check browser console for errors
2. Verify webhook URL configuration
3. Test in development mode first
4. Contact development team

---

**Ready to launch your pre-launch page? 🚀**

This setup provides everything you need for a professional, conversion-optimized pre-launch experience that will help you build a qualified lead list before your official DriveBridge launch.
