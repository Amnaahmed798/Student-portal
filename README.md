# Student Portal - Next.js 14 App

A modern student portal built with Next.js 14, Supabase authentication, and Redis caching for optimal performance.

## 🚀 Features

- **Authentication**: Secure email/password login with Supabase
- **Protected Routes**: Course page accessible only to authenticated users
- **Database**: PostgreSQL database with Supabase
- **Caching**: Redis caching for course data with 30-second TTL
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time**: Fast course loading with cache indicators

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Caching**: Upstash Redis
- **Deployment**: Vercel-ready

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v18 or later)
2. **npm** or **yarn**
3. **Supabase account** - [Create one here](https://supabase.com)
4. **Upstash Redis account** - [Create one here](https://upstash.com)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Navigate to the project directory
cd student-portal

# Install dependencies
npm install
```

### 2. Set up Supabase

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project
3. Go to **Settings** → **API** to get your project URL and anon key
4. Go to **SQL Editor** and run the setup script:

```sql
-- Copy and paste the contents of supabase-setup.sql
-- This creates the courses table and inserts dummy data
```

### 3. Set up Upstash Redis

1. Go to [Upstash Console](https://console.upstash.com)
2. Create a new Redis database
3. Get your REST URL and token from the database details

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy from env.example
cp env.example .env.local
```

Then update `.env.local` with your actual values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Upstash Redis Configuration
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

### 5. Run the Application

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
student-portal/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── courses/
│   │   │       └── route.ts          # API route with Redis caching
│   │   ├── courses/
│   │   │   └── page.tsx              # Protected courses page
│   │   ├── login/
│   │   │   └── page.tsx              # Authentication page
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Home page
│   └── lib/
│       ├── supabase.ts               # Supabase client
│       └── redis.ts                  # Redis client
├── supabase-setup.sql                # Database setup script
├── env.example                       # Environment variables template
└── README.md
```

## 🔧 How It Works

### Authentication Flow

1. User visits `/login` page
2. Can toggle between Sign In and Sign Up
3. Supabase handles authentication
4. Authenticated users are redirected to `/courses`
5. Unauthenticated users are redirected to `/login`

### Course Data Flow

1. **First Request**: 
   - API checks Redis cache
   - Cache miss → Fetch from Supabase
   - Store in Redis with 30s TTL
   - Return data to client

2. **Subsequent Requests**:
   - API checks Redis cache
   - Cache hit → Return cached data
   - Client shows "📦 Cached" indicator

3. **Cache Expiry**:
   - After 30 seconds, cache expires
   - Next request fetches fresh data from Supabase
   - Client shows "🔄 Fresh" indicator

### Database Schema

```sql
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Styling**: Clean, professional interface with Tailwind CSS
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Cache Indicators**: Visual feedback for cache status

## 🔒 Security

- **Row Level Security (RLS)**: Enabled on courses table
- **Authentication Required**: Protected routes check user session
- **Environment Variables**: Sensitive data stored securely
- **Supabase Auth**: Enterprise-grade authentication

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your deployment platform:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

## 🧪 Testing the Application

1. **Home Page**: Visit `/` to see the landing page
2. **Authentication**: Go to `/login` to sign up or sign in
3. **Protected Route**: Try accessing `/courses` without authentication
4. **Cache Testing**: 
   - Sign in and visit `/courses`
   - Refresh the page multiple times
   - Watch the cache indicator change between "Fresh" and "Cached"

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **Environment Variables**: Make sure all required variables are set
2. **Supabase Connection**: Verify your URL and anon key are correct
3. **Redis Connection**: Check your Upstash credentials
4. **Database**: Ensure the courses table exists and has data

### Getting Help

- Check the [Supabase Documentation](https://supabase.com/docs)
- Review [Upstash Redis Docs](https://docs.upstash.com/redis)
- Open an issue in this repository

---

**Built with ❤️ using Next.js, Supabase, and Redis**