# HabitFlow - Personal Habit Tracker

A modern web application for tracking your reading, fitness, and journaling habits. Built with Next.js, Supabase, and Google Books API.

## Features

### 📚 Book Tracking
- Search books using Google Books API
- Track reading progress with visual indicators
- Set daily reading targets (time-based or page-based)
- Add learning notes for each book
- View overall reading statistics

### 🔐 Authentication
- Google OAuth sign-in via Supabase
- Protected routes with middleware
- Persistent sessions
- User profile management

### 🎯 Coming Soon
- Gym workout tracking
- Daily journaling
- Habit streaks and achievements
- Analytics and insights

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Authentication**: Supabase Auth with Google OAuth
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **API**: Google Books API
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account (free tier)
- Google Cloud Console account

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mind-lodger
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Configure authentication**
   
   Follow the detailed guide in **QUICK_START.md** or **AUTH_SETUP.md** to:
   - Set up Supabase project
   - Configure Google OAuth
   - Get your API keys

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:3000`

## Documentation

- **QUICK_START.md** - 5-minute setup guide for authentication
- **AUTH_SETUP.md** - Comprehensive authentication setup with troubleshooting
- **BOOK_FEATURE.md** - Complete guide to the book tracking feature
- **SETUP_INSTRUCTIONS.md** - Book feature setup and usage

## Project Structure

```
├── app/
│   ├── (auth)/
│   │   └── login/              # Login page
│   ├── auth/
│   │   └── callback/           # OAuth callback handler
│   ├── books/                  # Book tracking pages
│   ├── dashboard/              # Dashboard page
│   └── layout.tsx              # Root layout with sidebar
├── components/
│   ├── auth/                   # Auth-related components
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── auth/                   # Auth context and utilities
│   ├── books/                  # Book-related logic
│   └── supabase/               # Supabase clients
├── middleware.ts               # Route protection
└── .env.local                  # Environment variables (create this)
```

## Key Features Explained

### Authentication Flow
1. User visits any protected route
2. Middleware checks authentication status
3. Redirects to `/login` if not authenticated
4. User clicks "Continue with Google"
5. Google OAuth flow completes
6. Callback handler processes the session
7. User redirected to `/dashboard`

### Book Tracking
1. Search for books using Google Books API
2. Add books to your personal library
3. Set reading targets (e.g., "10 pages/day" or "30 min/day")
4. Update progress as you read
5. Add notes and learnings
6. View overall statistics

### Data Storage
- **Authentication**: Managed by Supabase
- **Book Data**: Currently using localStorage (can be migrated to Supabase)
- **User Sessions**: Secure HTTP-only cookies

## Environment Variables

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Supabase Dashboard → Settings → API |

## Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in project settings
4. Deploy

### Other Platforms
1. Build the project: `npm run build`
2. Set environment variables
3. Deploy the `.next` folder
4. Update Google OAuth redirect URIs for production domain

## Troubleshooting

### Authentication Issues
- Check `.env.local` has correct Supabase credentials
- Verify Google OAuth redirect URI matches Supabase callback URL
- Clear browser cookies and try again
- See **AUTH_SETUP.md** for detailed troubleshooting

### Book Search Not Working
- Check internet connection
- Verify Google Books API is accessible
- Check browser console for errors

### Images Not Loading
- Ensure `next.config.ts` includes Google Books domain
- Check for CORS errors in console

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions:
1. Check the documentation files (QUICK_START.md, AUTH_SETUP.md)
2. Review troubleshooting sections
3. Check browser console for errors
4. Open an issue on GitHub

## Roadmap

- [ ] Migrate book storage to Supabase database
- [ ] Add gym workout tracking
- [ ] Implement daily journaling
- [ ] Add habit streaks and achievements
- [ ] Create analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Social features (share progress)
- [ ] Export data functionality

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend and authentication
- [Google Books API](https://developers.google.com/books) - Book data
- [Radix UI](https://www.radix-ui.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - Styling

---

Built with ❤️ for habit tracking enthusiasts
