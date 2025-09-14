# SolveMyProblem - Vercel Deployment Ready

This is a Vercel-ready version of the SolveMyProblem SaaS application. The original microservices architecture has been converted to Vercel API routes for seamless deployment.

## Features

- **Authentication**: Google OAuth integration
- **Problem Submission**: File upload and processing
- **Credit System**: User credit management
- **Analytics**: Problem solving statistics
- **Modern UI**: React with Bootstrap and custom styling

## Architecture

The application has been restructured for Vercel deployment:

- **Frontend**: Next.js React application
- **API Routes**: Converted microservices to `/api` routes
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT-based with Google OAuth

## API Endpoints

### Authentication
- `POST /api/auth/google` - Google OAuth authentication

### Problems
- `POST /api/problems/create` - Create new problem submission
- `GET /api/problems/recent` - Get recent problems
- `GET /api/problems/[id]` - Get problem by ID
- `DELETE /api/problems/[id]` - Delete problem
- `GET /api/problems/analytics` - Get analytics data

### Users
- `GET /api/users/profile` - Get user profile
- `POST /api/users/credits` - Add credits to user
- `POST /api/users/deductCredits` - Deduct credits from user

### Payments
- `POST /api/payments/purchase` - Process credit purchase
- `GET /api/payments/credits` - Get user credits

### Reports
- `GET /api/reports/analytics` - Get system analytics

## Environment Variables

Copy `env.example` to `.env.local` and configure:

```bash
# Database
DATABASE_URL=postgresql://username:password@host:port/database

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Next.js
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-nextauth-secret

# Public (client-side)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
```

## Deployment to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variables**:
   - Go to your Vercel dashboard
   - Navigate to your project settings
   - Add all environment variables from `env.example`

5. **Database Setup**:
   - Use a PostgreSQL database (Vercel Postgres, Supabase, or external)
   - Update `DATABASE_URL` in environment variables

## Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set up Environment Variables**:
   ```bash
   cp env.example .env.local
   # Edit .env.local with your values
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Database Setup**:
   - Ensure PostgreSQL is running
   - Create database and update `DATABASE_URL`
   - Tables will be created automatically on first run

## Database Schema

The application uses Sequelize ORM with the following models:

- **Users**: User accounts with Google OAuth integration
- **Problems**: Problem submissions with file data and solutions

## File Structure

```
├── api/                    # Vercel API routes
│   ├── auth/              # Authentication endpoints
│   ├── problems/          # Problem management
│   ├── users/             # User management
│   ├── payments/          # Payment processing
│   └── reports/           # Analytics and reporting
├── components/            # React components
├── context/               # React context providers
├── lib/                   # Utility libraries
├── middleware/            # Authentication middleware
├── models/                # Database models
├── pages/                 # Next.js pages
├── styles/                # CSS styles
└── public/                # Static assets
```

## Migration from Original

This version maintains the same functionality as the original microservices architecture but consolidates everything into a single Vercel deployment:

- **Auth Service** → `/api/auth/*`
- **Problem Service** → `/api/problems/*`
- **User Service** → `/api/users/*`
- **Payment Service** → `/api/payments/*`
- **Reporting Service** → `/api/reports/*`
- **Solver Service** → Integrated into problem creation

## Support

For issues or questions, please refer to the original project documentation or create an issue in the repository.
