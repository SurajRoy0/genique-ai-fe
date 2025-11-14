# Gallery AI - Frontend

A modern, responsive Next.js frontend application for the Gallery AI platform. Create stunning AI-generated photos with custom model training, professional headshots, and social media content.

![Next.js](https://img.shields.io/badge/Next.js-15.2.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### Core Functionality
- **AI Image Generation** - Generate professional photos using trained AI models
- **Custom Model Training** - Train AI models on your personal images
- **Album Management** - Organize and categorize your generated images
- **User Authentication** - Secure login and registration system
- **Dashboard Analytics** - Track usage and generation statistics

### User Experience
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme** - Toggle between themes for comfortable viewing
- **Real-time Updates** - Live status updates for image generation
- **Drag & Drop Upload** - Easy file upload for model training
- **Image Gallery** - Beautiful masonry layout for browsing images
- **Search & Filter** - Find images quickly with advanced filtering

### Professional Features
- **LinkedIn Headshots** - Perfect for professional networking
- **Social Media Content** - Generate content for Instagram, Facebook, etc.
- **Dating Profile Photos** - Create attractive profile pictures
- **Professional Portraits** - High-quality business portraits
- **Bulk Generation** - Generate multiple images at once

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15** - React framework with App Router
- **React 18** - UI library with latest features
- **TypeScript** - Type-safe JavaScript development

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Beautiful, accessible component library
- **Radix UI** - Headless UI primitives
- **Lucide React** - Beautiful icons
- **Framer Motion** - Smooth animations

### State Management & Data
- **Zustand** - Lightweight state management
- **React Query (TanStack Query)** - Server state management
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation

### Authentication & Storage
- **Supabase Auth** - User authentication
- **Supabase Database** - PostgreSQL database
- **Supabase Storage** - File storage

### External Integrations
- **Replicate AI** - AI model training and generation
- **Stripe** - Payment processing
- **Resend** - Email notifications

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v20.x recommended, v18+ supported)
- **npm, yarn, or pnpm** package manager
- **Supabase account** for database and authentication
- **Replicate account** for AI model integration
- **Stripe account** for payments (optional)
- **Resend account** for emails (optional)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd gallery-ai-fe
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Replicate AI Configuration
REPLICATE_API_TOKEN=your_replicate_api_token

# Stripe Configuration (Optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# Resend Configuration (Optional)
RESEND_API_KEY=your_resend_api_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### 4. Database Setup

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note down your project URL and anon key

2. **Set Up Database Schema**
   - Run the SQL queries from `supabase-queries.md` in your Supabase SQL editor
   - Set up Row Level Security (RLS) policies
   - Create storage buckets for images

3. **Configure Storage**
   - Create a `generated_images` bucket
   - Set appropriate RLS policies
   - Configure CORS if needed

### 5. AI Model Setup

1. **Replicate Account**
   - Sign up at [replicate.com](https://replicate.com)
   - Get your API token

2. **Model Configuration**
   - Configure Flux Dev LORA trainer for model training
   - Set up Flux Dev and Flux Schnell for image generation
   - Update model URLs in the application

### 6. Start Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Visit `http://localhost:3000` to see your application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 15 app directory
│   ├── (dashboard)/        # Dashboard routes
│   │   ├── billing/        # Billing pages
│   │   ├── dashboard/      # Main dashboard
│   │   ├── gallery/        # Image gallery
│   │   ├── generate-image/ # Image generation
│   │   ├── models/         # Model management
│   │   └── settings/       # User settings
│   ├── auth/               # Authentication pages
│   ├── blogs/              # Blog pages
│   ├── pricing/            # Pricing page
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── authScreen/         # Authentication components
│   ├── common/             # Shared components
│   ├── dashboard/          # Dashboard components
│   ├── landingScreen/      # Landing page components
│   ├── magicui/            # Special UI effects
│   └── ui/                 # Base UI components
├── containers/             # Page containers
├── hooks/                  # Custom React hooks
├── interfaces/             # TypeScript interfaces
├── static/                 # Static data and constants
├── store/                  # State management
└── utils/                  # Utility functions
```

## 🎨 Key Components

### Authentication
- **AuthScreen** - Login and registration forms
- **AuthBanner** - Authentication page banner
- **UserInfo** - User profile display

### Dashboard
- **DashboardScreen** - Main dashboard with stats
- **GalleryScreen** - Image gallery with filtering
- **GenerateImageScreen** - AI image generation
- **TrainModelScreen** - Model training interface
- **BillingScreen** - Subscription management

### UI Components
- **Navbar** - Navigation header
- **Sidebar** - Dashboard sidebar
- **ThemeSwitcher** - Dark/light theme toggle
- **ImagePreview** - Image preview modal
- **AlbumSelector** - Album selection component

## 🔧 Configuration

### Theme Configuration
The app uses a custom theme system with Tailwind CSS. Configure themes in `tailwind.config.ts`.

### API Configuration
Update API endpoints in `src/utils/apiHandlers.ts` for backend communication.

### AI Model Configuration
Configure AI models in the respective components and API handlers.

## 🧪 Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Type checking
npx tsc --noEmit     # Check TypeScript types
```

### Code Quality

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Type checking

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

## 🎯 Performance Optimization

- **Next.js Image Optimization** - Automatic image optimization
- **Code Splitting** - Automatic route-based code splitting
- **Lazy Loading** - Components and images loaded on demand
- **Caching** - Efficient caching strategies
- **Bundle Analysis** - Optimized bundle sizes

## 🔒 Security Features

- **Authentication** - Secure user authentication
- **Authorization** - Role-based access control
- **Input Validation** - Form validation with Zod
- **XSS Protection** - Built-in Next.js security
- **CSRF Protection** - Cross-site request forgery protection

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**
   - Connect your GitHub repository to Vercel
   - Configure environment variables
   - Deploy automatically

2. **Environment Variables**
   - Add all required environment variables
   - Configure production URLs

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- **Netlify**
- **Railway**
- **DigitalOcean App Platform**
- **AWS Amplify**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use proper component composition
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔄 Version History

- **v0.1.0** - Initial release
  - Basic authentication
  - Image generation
  - Model training
  - Gallery management
  - Responsive design
  - Dark/light theme

## 🙏 Acknowledgments

- **Next.js Team** - Amazing React framework
- **Vercel** - Deployment platform
- **Supabase** - Backend as a service
- **Replicate** - AI model hosting
- **Shadcn/ui** - Beautiful component library
