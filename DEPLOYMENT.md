# Vercel Deployment Guide

This guide will help you deploy the SolveMyProblem application to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Repository**: Push this code to a GitHub repository
3. **PostgreSQL Database**: Set up a PostgreSQL database (Vercel Postgres, Supabase, or external)

## Step 1: Prepare Your Repository

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Vercel ready"
   git branch -M main
   git remote add origin https://github.com/yourusername/SolveMyProblem.git
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Next.js project
5. Click "Deploy"

### Option B: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

## Step 3: Configure Environment Variables

In your Vercel dashboard:

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add the following variables:

### Required Variables

```
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXTAUTH_URL=https://your-project.vercel.app
NEXTAUTH_SECRET=your-nextauth-secret
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
```

### Getting Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `https://your-project.vercel.app/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google` (for development)

## Step 4: Database Setup

### Option A: Vercel Postgres (Recommended)

1. In your Vercel dashboard, go to "Storage"
2. Create a new Postgres database
3. Copy the connection string to `DATABASE_URL`

### Option B: External Database

Use services like:
- **Supabase**: [supabase.com](https://supabase.com)
- **PlanetScale**: [planetscale.com](https://planetscale.com)
- **Railway**: [railway.app](https://railway.app)

## Step 5: Initialize Database

After deployment, you need to initialize the database tables. You can do this by:

1. **Using Vercel Functions**: Create a one-time API endpoint to initialize
2. **Manual Setup**: Connect to your database and run the initialization script

### Create Database Initialization Endpoint

Create `api/init-db.js`:

```javascript
const initializeDatabase = require('../lib/initDatabase');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await initializeDatabase();
    res.status(200).json({ message: 'Database initialized successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Database initialization failed', error: error.message });
  }
}
```

Then call this endpoint once after deployment:
```bash
curl -X POST https://your-project.vercel.app/api/init-db
```

## Step 6: Test Your Deployment

1. Visit your deployed URL
2. Test Google OAuth login
3. Test problem submission
4. Verify all API endpoints work

## Troubleshooting

### Common Issues

1. **Database Connection Errors**:
   - Verify `DATABASE_URL` is correct
   - Check if database allows external connections
   - Ensure SSL is configured properly

2. **Google OAuth Issues**:
   - Verify redirect URIs in Google Console
   - Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - Ensure `NEXTAUTH_URL` matches your domain

3. **Build Errors**:
   - Check Node.js version compatibility
   - Verify all dependencies are in `package.json`
   - Check for TypeScript errors

### Environment Variables Not Working

- Ensure variables are set in Vercel dashboard
- Redeploy after adding new variables
- Check variable names match exactly

### Database Issues

- Verify connection string format
- Check database permissions
- Ensure tables are created

## Monitoring

1. **Vercel Analytics**: Monitor performance and usage
2. **Function Logs**: Check API route logs in Vercel dashboard
3. **Database Monitoring**: Use your database provider's monitoring tools

## Scaling

Vercel automatically handles:
- **Serverless Functions**: Auto-scaling API routes
- **CDN**: Global content delivery
- **Edge Functions**: Low-latency responses

For high-traffic applications:
- Consider database connection pooling
- Implement caching strategies
- Monitor function execution limits

## Security

1. **Environment Variables**: Never commit secrets to Git
2. **CORS**: Configure properly for your domain
3. **Rate Limiting**: Implement API rate limiting
4. **Input Validation**: Validate all user inputs
5. **Authentication**: Secure JWT implementation

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Project Issues**: Create issues in your repository
