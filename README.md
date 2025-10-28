# PORTIFY.AI - AI-Powered Portfolio Builder

A modern, AI-enhanced portfolio creation platform that helps users build professional portfolios with intelligent content generation and multiple customizable templates.

## 🌟 Features

### Core Functionality
- **AI-Powered Content Generation**: Uses Google Gemini AI to analyze resumes and generate professional portfolio content
- **Multiple Templates**: Choose from 6 beautiful templates (Modern, Minimal, Creative, Glassmorphism, Gradient, Neumorphism)
- **Real-time Editor**: Live preview with instant editing capabilities
- **File Upload & Analysis**: Support for PDF, DOC, DOCX, and image files with OCR processing
- **Authentication System**: JWT-based authentication with Google OAuth support
- **Admin Dashboard**: Comprehensive admin panel for user and portfolio management

### Portfolio Features
- **Responsive Design**: Mobile-first approach with perfect cross-device compatibility
- **SEO Optimization**: Meta tags and structured data for better search visibility
- **Custom Domains**: Support for custom domain integration (pro feature)
- **Analytics Tracking**: View tracking and performance analytics
- **Export Options**: JSON and HTML export functionality

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- MongoDB (local or cloud instance)
- Google Gemini API key (for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portify-ai.git
   cd portify-ai
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   pnpm install

   # Install server dependencies
   cd server
   pnpm install
   cd ..
   ```

3. **Set up environment variables**

   Copy the example environment files:
   ```bash
   cp server/.env.example server/.env
   cp .env.example .env
   ```

   Edit `server/.env` with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfoliomaker
   JWT_SECRET=your-super-secret-jwt-key-here
   SESSION_SECRET=your-session-secret-here
   ADMIN_ID=admin
   ADMIN_PASSWORD=your-admin-password
   CORS_ORIGIN=http://localhost:5173
   ```

   Edit `.env` with your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Set up MongoDB**
   ```bash
   # Make sure MongoDB is running locally, or update MONGODB_URI for cloud instance
   ```

5. **Start the development servers**
   ```bash
   # Start both frontend and backend concurrently
   pnpm run dev

   # Or start them separately:
   # Frontend
   pnpm run dev:frontend

   # Backend (in another terminal)
   pnpm run dev:backend
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Admin login: Use admin/admin123 (configurable in .env)

## 📁 Project Structure

```
portflopom/
├── src/                          # Frontend React application
│   ├── components/               # Reusable UI components
│   │   ├── templates/           # Portfolio templates
│   │   └── ...
│   ├── pages/                   # Page components
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility libraries
│   ├── utils/                   # Helper functions and AI integration
│   └── ...
├── server/                      # Backend Node.js/Express server
│   ├── config/                  # Database and authentication config
│   ├── models/                  # MongoDB schemas
│   ├── uploads/                 # File upload storage
│   └── index.js                 # Main server file
├── scripts/                     # Utility scripts
└── ...
```

## 🔧 Configuration

### Environment Variables

#### Server (.env)
- `NODE_ENV`: Environment mode (development/production)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret (use strong random string)
- `SESSION_SECRET`: Session secret for Passport.js
- `GOOGLE_CLIENT_ID`: Google OAuth client ID (optional)
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret (optional)
- `ADMIN_ID`: Admin login username
- `ADMIN_PASSWORD`: Admin login password
- `CORS_ORIGIN`: Frontend URL for CORS

#### Frontend (.env)
- `VITE_GEMINI_API_KEY`: Google Gemini AI API key
- `VITE_API_URL`: Backend API base URL

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin-login` - Admin login
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - Logout

### Portfolios
- `GET /api/portfolios` - Get user's portfolios
- `POST /api/portfolios` - Create new portfolio
- `PUT /api/portfolios/:id` - Update portfolio
- `DELETE /api/portfolios/:id` - Delete portfolio
- `GET /api/portfolios/public/:identifier` - Get public portfolio

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/portfolios` - Get all portfolios
- `GET /api/admin/analytics` - Get analytics data
- `PUT /api/admin/users/:id/status` - Update user status
- `PUT /api/admin/portfolios/:id/status` - Update portfolio status

### File Upload
- `POST /api/upload` - Upload files (images/documents)

## 🎨 Templates

1. **Modern** - Clean, professional design with bold typography
2. **Minimal** - Ultra-clean layout with generous white space
3. **Creative** - Bold, expressive design with dynamic elements
4. **Glassmorphism** - Frosted glass effect with depth and transparency
5. **Gradient** - Vibrant gradients with smooth color transitions
6. **Neumorphism** - Soft shadows with tactile, 3D-like appearance

## 🤖 AI Features

### Resume Analysis
- Upload PDF, DOC, DOCX files
- AI-powered text extraction and analysis
- Automatic form field population
- OCR support for scanned documents

### Content Enhancement
- Professional content rewriting
- Tone adjustment (Professional/Friendly/Creative)
- Template-specific optimization
- Skill and experience enhancement

## 🔒 Security Features

- **Rate Limiting**: API rate limiting to prevent abuse
- **Input Validation**: Comprehensive validation using express-validator
- **JWT Authentication**: Secure token-based authentication
- **CORS Protection**: Configurable CORS settings
- **Error Handling**: Proper error responses without sensitive data leaks

## 📊 Admin Dashboard

### Features
- User management (activate/suspend/delete users)
- Portfolio management (publish/archive/delete)
- Analytics dashboard with key metrics
- Real-time activity monitoring
- Export functionality

### Default Admin Credentials
- Username: admin
- Password: admin123

## 🚀 Deployment

### Production Setup

1. **Environment Configuration**
   ```env
   NODE_ENV=production
   JWT_SECRET=<strong-random-secret>
   SESSION_SECRET=<strong-random-secret>
   MONGODB_URI=<production-mongodb-url>
   CORS_ORIGIN=<your-domain>
   ```

2. **Build the application**
   ```bash
   pnpm run build
   ```

3. **Start production server**
   ```bash
   cd server
   NODE_ENV=production pnpm start
   ```

### Docker Deployment (Optional)

```dockerfile
# Dockerfile example
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run tests (when implemented)
pnpm test

# Run linting
pnpm lint
```

## 📝 Development

### Available Scripts

```bash
# Development
pnpm run dev              # Start both frontend and backend
pnpm run dev:frontend     # Start frontend only
pnpm run dev:backend      # Start backend only

# Database
pnpm run setup-db         # Setup database
pnpm run init-db          # Initialize database
pnpm run check-db         # Check database status
pnpm run reset-db         # Reset database

# Build
pnpm run build            # Build for production
pnpm run build:dev        # Development build

# Quality
pnpm run lint             # Run ESLint
```

### Database Management

```bash
# Initialize database with sample data
cd server
node scripts/init-db.js

# Check database connection and indexes
node scripts/check-db.js

# Reset database (WARNING: deletes all data)
node scripts/reset-db.js
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting guide
- Review the API documentation

## 🎯 Roadmap

### Upcoming Features
- [ ] Email verification for user registration
- [ ] Password reset functionality
- [ ] Custom domain support
- [ ] Advanced analytics
- [ ] Portfolio templates marketplace
- [ ] Multi-language support
- [ ] API rate limiting per user plan
- [ ] Backup and restore functionality

---

Built with ❤️ using React, TypeScript, Node.js, Express, MongoDB, and Google Gemini AI