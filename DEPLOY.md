# Fix 404 on Vercel

If you see **404: NOT_FOUND** after deploying:

## 1. Vercel project settings

In the Vercel dashboard → your project → **Settings** → **General**:

- **Framework Preset:** `Vite` (or **Other**)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` (default)
- **Root Directory:** leave empty (or `.`)

Save and redeploy.

## 2. Redeploy

- Go to **Deployments** → open the **⋯** on the latest deployment → **Redeploy**.
- Or push a new commit to your GitHub repo so Vercel redeploys.

## 3. Check the deployment

- Open the **production URL** (e.g. `https://your-project.vercel.app`).
- If the **home page** still returns 404, the build output is wrong (check **Deployments** → build logs).
- If only **sub-routes** (e.g. `/shop`, `/cart`) return 404, the `vercel.json` rewrites may not be applied — ensure `vercel.json` is in the **root** of the repo and that you redeployed after adding it.

## 4. If you use Netlify instead

Create `public/_redirects` with:

```
/*    /index.html   200
```

Commit, push, and redeploy. Netlify will serve `index.html` for all routes.
