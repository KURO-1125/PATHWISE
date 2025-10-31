# PathWise - AI-Powered Learning Path Generator

PathWise is a full-stack web application that generates personalized learning roadmaps using AI. Users can input any learning goal and receive a structured, step-by-step path with curated resources and progress tracking.

## 🚀 Features

- **AI-Generated Roadmaps**: Enter any learning goal and get a personalized 5-step roadmap
- **User Authentication**: Secure sign-up/sign-in with Supabase Auth
- **Progress Tracking**: Mark steps as complete and visualize your progress
- **Resource Curation**: Each step includes carefully selected free learning resources
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dashboard**: View all your learning paths and track overall progress

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite + Tailwind CSS
- **Backend**: Vercel Serverless Functions
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: Hugging Face Inference API (free tier)
- **Deployment**: Vercel (free tier)
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier)
- Hugging Face account (free tier)
- Vercel account (free tier)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd pathwise
npm install --legacy-peer-deps
```

> **Development Note**: In local development, the app uses mock data and localStorage for persistence. The serverless API functions only work when deployed to Vercel. This allows you to test the full UI/UX flow locally without needing to set up all external services first.

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key
```

### 3. Supabase Database Setup

Create the following tables in your Supabase project:

```sql
-- Users table (automatically created by Supabase Auth)

-- Roadmaps table
CREATE TABLE roadmaps (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  goal TEXT NOT NULL,
  roadmap_json JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Progress table
CREATE TABLE progress (
  id SERIAL PRIMARY KEY,
  roadmap_id INTEGER REFERENCES roadmaps(id) ON DELETE CASCADE,
  step_id INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own roadmaps" ON roadmaps
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own roadmaps" ON roadmaps
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own progress" ON progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM roadmaps 
      WHERE roadmaps.id = progress.roadmap_id 
      AND roadmaps.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage their own progress" ON progress
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM roadmaps 
      WHERE roadmaps.id = progress.roadmap_id 
      AND roadmaps.user_id = auth.uid()
    )
  );
```

### 4. Development

```bash
npm run dev
```

Visit `http://localhost:5173` to see the app.

### 5. Deployment

#### Deploy to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# VITE_SUPABASE_URL
# VITE_SUPABASE_ANON_KEY
# VITE_HUGGINGFACE_API_KEY
```

## 📁 Project Structure

```
pathwise/
├── api/                    # Vercel serverless functions
│   ├── generateRoadmap.js  # AI roadmap generation
│   ├── saveRoadmap.js      # Save roadmap to database
│   └── updateProgress.js   # Update learning progress
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── LoadingSpinner.jsx
│   │   └── Navbar.jsx
│   ├── pages/             # Page components
│   │   ├── Auth.jsx       # Login/signup
│   │   ├── Dashboard.jsx  # User dashboard
│   │   ├── GoalInput.jsx  # Goal input form
│   │   ├── Landing.jsx    # Landing page
│   │   └── RoadmapDisplay.jsx # Roadmap viewer
│   ├── hooks/             # Custom React hooks
│   │   └── useAuth.js     # Authentication hook
│   ├── lib/               # Utilities and config
│   │   └── supabase.js    # Supabase client
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── .env.example           # Environment variables template
├── vercel.json            # Vercel configuration
└── tailwind.config.js     # Tailwind CSS config
```

## 🔧 Configuration

### Hugging Face API

The app uses Hugging Face's free inference API. You can:

1. Get a free API key from [Hugging Face](https://huggingface.co/settings/tokens)
2. The current implementation uses a mock response for reliability
3. To use actual AI generation, modify `api/generateRoadmap.js`

### Supabase Setup

1. Create a new project at [Supabase](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Run the SQL commands above to create the required tables
4. Enable Row Level Security for data protection

## 🎯 Usage

1. **Sign Up**: Create an account or sign in
2. **Create Path**: Enter your learning goal (e.g., "Learn React development")
3. **View Roadmap**: Review the generated 5-step learning path
4. **Save & Track**: Save the roadmap and mark steps as complete
5. **Dashboard**: Monitor progress across all your learning paths

## 🚀 Deployment Notes

- All services used are on free tiers
- Vercel provides 100GB bandwidth/month (free)
- Supabase provides 500MB database + 2GB bandwidth (free)
- Hugging Face provides limited free API calls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

If you encounter any issues:

1. Check the environment variables are set correctly
2. Verify Supabase tables are created with proper policies
3. Ensure API keys are valid and have proper permissions
4. Check browser console for any JavaScript errors

## 🔮 Future Enhancements

- [ ] Gamification with badges and streaks
- [ ] Collaborative learning paths
- [ ] PDF export functionality
- [ ] Dark mode toggle
- [ ] Advanced AI models integration
- [ ] Mobile app version