# Bluefire Solution - Deployment Guide

This guide provides step-by-step instructions for deploying the Bluefire Solution website on Render, Vercel, or Railway.

## Prerequisites

- Node.js 18+ installed locally
- Git installed
- A GitHub account (for Render and Railway)
- MySQL database (provided by the hosting platform or external service)

## Project Structure

```
bluefire-solution/
├── client/              # React frontend
├── server/              # Express backend with tRPC
├── drizzle/             # Database schema and migrations
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── seed-db.mjs          # Database seeding script
```

## Environment Variables Required

The following environment variables must be set on your hosting platform:

```
DATABASE_URL=mysql://user:password@host:port/database
JWT_SECRET=your-secret-key-here
NODE_ENV=production
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=your-owner-id
OWNER_NAME=Your Name
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_ANALYTICS_ENDPOINT=your-analytics-endpoint
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

## Deployment on Render

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/bluefire-solution.git
git push -u origin main
```

### Step 2: Create a Render Service

1. Go to [render.com](https://render.com) and sign in
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: bluefire-solution
   - **Environment**: Node
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Plan**: Standard (or higher)

### Step 3: Add Environment Variables

In the Render dashboard, go to Environment and add all required environment variables listed above.

### Step 4: Add MySQL Database

1. Create a new MySQL database on Render or use an external provider (e.g., PlanetScale, AWS RDS)
2. Set the `DATABASE_URL` environment variable with your database connection string
3. Run migrations: The database will be automatically set up on first deployment

### Step 5: Deploy

Click "Deploy" and wait for the deployment to complete. Your site will be live at `https://your-service-name.onrender.com`

## Deployment on Vercel

### Step 1: Push to GitHub

Follow the same steps as Render above.

### Step 2: Import Project to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." and select "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Other
   - **Build Command**: `pnpm build`
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install`

### Step 3: Add Environment Variables

In the Vercel dashboard, go to Settings > Environment Variables and add all required variables.

### Step 4: Configure Database

Set up a MySQL database (e.g., PlanetScale, AWS RDS) and add the `DATABASE_URL` to environment variables.

### Step 5: Deploy

Vercel will automatically deploy your project. Your site will be live at `https://your-project-name.vercel.app`

## Deployment on Railway

### Step 1: Push to GitHub

Follow the same steps as Render above.

### Step 2: Create a New Project on Railway

1. Go to [railway.app](https://railway.app) and sign in
2. Click "New Project"
3. Select "GitHub Repo" and connect your repository
4. Railway will automatically detect the Node.js project

### Step 3: Add MySQL Database

1. In your Railway project, click "Add Service"
2. Select "MySQL"
3. Railway will create a database and provide a connection string
4. Add the `DATABASE_URL` environment variable with the connection string

### Step 4: Add Other Environment Variables

In the Railway dashboard, add all required environment variables listed above.

### Step 5: Configure Build and Start Commands

In the Railway service settings:
- **Build Command**: `pnpm install && pnpm build`
- **Start Command**: `pnpm start`

### Step 6: Deploy

Railway will automatically deploy your project. Your site will be live at the provided Railway domain.

## Post-Deployment Steps

### 1. Run Database Migrations

After deployment, run the database migrations:

```bash
pnpm drizzle-kit migrate
```

Or manually execute the SQL files in `drizzle/` directory.

### 2. Seed Initial Data

Run the seed script to populate the database with sample services and testimonials:

```bash
node seed-db.mjs
```

### 3. Verify the Site

Visit your deployed URL and verify:
- Navigation works correctly
- Contact form submits successfully
- All pages load without errors
- Services and testimonials display properly

## Troubleshooting

### Database Connection Issues

- Verify the `DATABASE_URL` environment variable is correctly set
- Check that your database is accessible from the hosting platform
- Ensure the database user has proper permissions

### Build Failures

- Check that all dependencies are installed: `pnpm install`
- Verify Node.js version is 18 or higher
- Check build logs for specific error messages

### Runtime Errors

- Check application logs on your hosting platform
- Verify all environment variables are set
- Ensure the database is running and accessible

## Custom Domain Setup

To use a custom domain:

1. **Render**: Go to Settings > Custom Domains and add your domain
2. **Vercel**: Go to Settings > Domains and add your domain
3. **Railway**: Go to Settings > Domains and add your domain

Then update your domain registrar's DNS records to point to your hosting provider.

## Monitoring and Maintenance

- Monitor application logs regularly
- Set up error tracking (e.g., Sentry)
- Regularly backup your database
- Keep dependencies updated
- Monitor performance and optimize as needed

## Support

For deployment issues, refer to the official documentation:
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
