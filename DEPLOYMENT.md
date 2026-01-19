# Firebase Deployment Guide

## Setup

Firebase configuration has been added to deploy your Next.js website to Firebase Hosting.

### Prerequisites

1. Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

## Deployment Steps

### Option 1: Using npm script (Recommended)

```bash
npm run deploy
```

This will:
1. Build your Next.js app for production
2. Export static files to the `out` folder
3. Deploy to Firebase Hosting

### Option 2: Manual deployment

```bash
# Build and export
npm run build

# Deploy to Firebase
firebase deploy
```

## Configuration Files

- **firebase.config.ts** - Firebase SDK configuration
- **.firebaserc** - Firebase project settings
- **firebase.json** - Hosting configuration

## Project Details

- **Project ID**: a2edigital
- **Hosting URL**: https://a2edigital.web.app
- **Custom Domain**: a2edigital.com (configure in Firebase Console)

## First Time Setup

If this is your first deployment:

1. Initialize Firebase (if not already done):
```bash
firebase init hosting
```

2. Select your project: `a2edigital`
3. Set public directory to: `out`
4. Configure as single-page app: `Yes`
5. Set up automatic builds: `No`

## Custom Domain

To use your custom domain (a2edigital.com):

1. Go to Firebase Console > Hosting
2. Click "Add custom domain"
3. Follow the DNS configuration steps
4. Add the provided DNS records to your domain registrar

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run export` - Build and export static files
- `npm run deploy` - Deploy to Firebase
- `firebase serve` - Test production build locally

## Notes

- The site is configured for static export (`output: 'export'`)
- Images are unoptimized for static hosting
- All routes are rewritten to index.html for client-side routing
