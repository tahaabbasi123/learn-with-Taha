# Learn with Taha - Frontend (Next.js) - Deployment Guide

## Deploy on Vercel

### Step 1: Create GitHub Repository
1. Go to github.com and create a new repository (e.g., `learn-with-taha`)
2. Upload ALL files from this folder to the repository

### Step 2: Deploy on Vercel
1. Go to vercel.com and sign up/login
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Settings:
   - Framework: Next.js
   - Build Command: `next build`
   - Install Command: `npm install`
5. **IMPORTANT** - Add Environment Variables:
   - `NEXT_PUBLIC_API_URL` = `https://your-backend-url.com`
   - (Set this to wherever your backend is hosted)
6. Click "Deploy"

### Step 3: After Deploy
- Site will be live at `your-project.vercel.app`
- Add custom domain in Vercel dashboard → Settings → Domains
- **The backend MUST be deployed separately** (see backend folder)
