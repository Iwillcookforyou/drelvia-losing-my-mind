# How to Deploy Your Drelvia Site

## Step 1: Download These Files

You need to upload ALL the files in THIS folder to GitHub.

**What tool are you using right now?**
- Bolt.new? → Click the "Download" button in the top right
- VS Code Online? → Right-click any file in the left sidebar → "Download"
- Local VS Code? → The files are already on your computer at: `/tmp/cc-agent/60681822/project`

## Step 2: Upload to GitHub

1. Go to https://github.com/new
2. Create a new repository (name it whatever you want)
3. Click "uploading an existing file"
4. Drag ALL the files from your download into GitHub
5. Click "Commit changes"

## Step 3: Deploy to Vercel

1. Go to https://vercel.com
2. Click "Import Project"
3. Select your GitHub repository
4. **IMPORTANT:** Add these 2 Environment Variables:

```
VITE_SUPABASE_URL=https://olsfltahvtcvqthgxncd.supabase.co
```

```
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9sc2ZsdGFodnRjdnF0aGd4bmNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMzk5NjksImV4cCI6MjA3OTYxNTk2OX0.08e7g3WlxRFdPzQ2G5mwtvpMU66vR9m9mrOeAmpzLSE
```

5. Click "Deploy"

## You're Done!

Your site will be live in 2-3 minutes.

---

## Files Included:

- ✅ All React components
- ✅ Supabase database connection
- ✅ All your course data
- ✅ Shopping cart system
- ✅ Checkout flow
- ✅ Responsive design
- ✅ Everything builds successfully

**The courses in your database:**
- AWS Fundamentals ($799)
- Azure Cloud Solutions ($899)
- Google Cloud Platform ($849)
- Kubernetes & Docker ($699)
- Cloud Security ($749)
- DevOps Essentials ($649)
