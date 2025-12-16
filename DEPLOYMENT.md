# AWS Amplify Deployment Guide

## Prerequisites
- AWS Account
- GitHub repository access (already set up: `git@github.com:Escose-Technologies/KAILBREZ.git`)

## Step-by-Step Deployment Instructions

### 1. Access AWS Amplify Console
1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Sign in with your AWS account credentials

### 2. Connect Your Repository
1. Click **"New app"** → **"Host web app"**
2. Select **"GitHub"** as your source
3. Authorize AWS Amplify to access your GitHub account (if first time)
4. Select the repository: **`Escose-Technologies/KAILBREZ`**
5. Select the branch: **`main`**
6. Click **"Next"**

### 3. Configure Build Settings
AWS Amplify will auto-detect the `amplify.yml` file. Verify these settings:

**Build settings:**
- **App name**: `KAILBREZ` (or your preferred name)
- **Build specification**: `amplify.yml` (should be auto-detected)
- **Environment variables**: Add these if you're using EmailJS:
  - `VITE_EMAILJS_SERVICE_ID` = your_service_id
  - `VITE_EMAILJS_TEMPLATE_ID_GENERAL` = your_template_id_for_general_inquiries
  - `VITE_EMAILJS_TEMPLATE_ID_BOOKING` = your_template_id_for_bookings
  - `VITE_EMAILJS_PUBLIC_KEY` = your_public_key

**Note**: If you don't have EmailJS set up yet, you can skip environment variables. The forms will use mailto fallback.

### 4. Review and Deploy
1. Review all settings
2. Click **"Save and deploy"**
3. AWS Amplify will:
   - Clone your repository
   - Install dependencies (`npm ci`)
   - Build the app (`npm run build`)
   - Deploy to a CloudFront distribution

### 5. Wait for Deployment
- The build process takes 3-5 minutes
- You can watch the build logs in real-time
- Once complete, you'll get a live URL like: `https://main.xxxxx.amplifyapp.com`

### 6. Custom Domain (Optional)
1. In Amplify Console, go to **"Domain management"**
2. Click **"Add domain"**
3. Enter your domain (e.g., `kailbrez.com`)
4. Follow DNS configuration instructions
5. AWS will handle SSL certificates automatically

## Build Configuration

The `amplify.yml` file is already configured with:
- **Pre-build**: `npm ci` (clean install)
- **Build**: `npm run build`
- **Artifacts**: `dist` directory
- **Cache**: `node_modules` for faster builds

## Environment Variables Setup

### If Using EmailJS:
1. In Amplify Console, go to your app
2. Click **"Environment variables"** in the left sidebar
3. Click **"Manage variables"**
4. Add each variable:
   - Variable name: `VITE_EMAILJS_SERVICE_ID`
   - Value: Your EmailJS service ID
   - Repeat for all EmailJS variables
5. Click **"Save"**
6. Redeploy the app (or it will auto-deploy on next commit)

## Continuous Deployment

AWS Amplify automatically:
- ✅ Deploys on every push to `main` branch
- ✅ Runs build checks
- ✅ Provides preview URLs for pull requests
- ✅ Shows build history and logs

## Troubleshooting

### Build Fails
- Check build logs in Amplify Console
- Verify `amplify.yml` syntax
- Ensure all dependencies are in `package.json`

### Environment Variables Not Working
- Make sure variable names start with `VITE_` prefix
- Redeploy after adding variables
- Check build logs for errors

### Assets Not Loading
- Verify paths use `/assets/` (not `./assets/`)
- Check browser console for 404 errors
- Ensure files are in `public/assets/` directory

## Post-Deployment Checklist

- [ ] Test all navigation links
- [ ] Verify forms work (EmailJS or mailto fallback)
- [ ] Check mobile responsiveness
- [ ] Test gallery filtering
- [ ] Verify all images load correctly
- [ ] Test contact forms
- [ ] Check SEO meta tags (view page source)
- [ ] Set up custom domain (if needed)

## Useful Links

- [AWS Amplify Documentation](https://docs.aws.amazon.com/amplify/)
- [Amplify Console](https://console.aws.amazon.com/amplify/)
- [EmailJS Setup Guide](https://www.emailjs.com/docs/)

## Support

If you encounter issues:
1. Check AWS Amplify build logs
2. Review browser console for errors
3. Verify environment variables are set correctly
4. Check GitHub repository for latest code

