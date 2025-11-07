# Vercel Deployment Guide

## Prerequisites

1. A Vercel account (sign up at https://vercel.com)
2. Your Supabase project credentials
3. (Optional) Google Maps API key if using location features

## Step 1: Prepare Your Repository

Make sure all changes are committed to your Git repository.

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push
```

## Step 2: Import Project to Vercel

1. Go to https://vercel.com/new
2. Import your Git repository
3. Vercel will automatically detect it's a Vite project

## Step 3: Configure Environment Variables

In the Vercel project settings, add these environment variables:

### Required Variables:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Optional Variables:
```
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_PUSHER_KEY=your_pusher_key (if using real-time features)
VITE_PUSHER_CLUSTER=your_pusher_cluster (if using real-time features)
```

## Step 4: Build Settings

Vercel should auto-detect these settings, but verify:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Step 5: Deploy

Click "Deploy" and Vercel will:
1. Install dependencies
2. Build your project
3. Deploy to a production URL

## Routing Configuration

The project includes:
- `vercel.json` - Configures SPA routing for Vercel
- `public/_redirects` - Fallback for client-side routing

These files ensure all routes work correctly with React Router.

## Post-Deployment

1. Test your deployment URL
2. Verify all routes work correctly
3. Check that environment variables are loaded
4. Test authentication flows

## Troubleshooting

### White Screen Issue
- Check browser console for errors
- Verify environment variables are set in Vercel dashboard
- Ensure Supabase URL and keys are correct

### 404 on Routes
- Verify `vercel.json` is in the project root
- Check that `_redirects` file is in the `public` folder

### Build Errors
- Run `npm run build` locally to identify issues
- Check Node.js version compatibility
- Review build logs in Vercel dashboard

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| VITE_SUPABASE_URL | Yes | Your Supabase project URL |
| VITE_SUPABASE_ANON_KEY | Yes | Your Supabase anonymous key |
| VITE_GOOGLE_MAPS_API_KEY | No | Google Maps API key for location features |
| VITE_PUSHER_KEY | No | Pusher key for real-time chat |
| VITE_PUSHER_CLUSTER | No | Pusher cluster region |

## Continuous Deployment

Once set up, Vercel will automatically:
- Deploy on every push to your main branch
- Create preview deployments for pull requests
- Roll back to previous deployments if needed

## Custom Domain

To add a custom domain:
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as instructed
4. Wait for SSL certificate provisioning

## Support

For issues specific to:
- Vercel deployment: https://vercel.com/docs
- Supabase: https://supabase.com/docs
- This project: Check the README.md
