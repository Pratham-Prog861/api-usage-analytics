# API Usage Analytics Platform 🚀

A stunning, full-featured API analytics platform built with React, Node.js, Express, PostgreSQL, and Docker. Track, analyze, and optimize your API performance with beautiful visualizations and real-time insights.

## ✨ Features

### 📊 Analytics & Monitoring

- **Real-time Dashboard** - Monitor your API performance at a glance
- **Interactive Charts** - Beautiful visualizations with Recharts
- **Usage Trends** - Track request patterns over time
- **Performance Metrics** - Response times, error rates, and success rates
- **Endpoint Analytics** - Identify your most used endpoints

### 🎨 Stunning UI/UX

- **Shadcn UI Components** - Beautiful, accessible components
- **Aceternity UI** - Modern animations and effects
- **Responsive Design** - Works perfectly on all devices
- **Dark Mode Ready** - Eye-friendly dark theme support
- **Smooth Animations** - Framer Motion powered interactions

### 🔐 Client Management

- **API Key Generation** - Automatic secure key generation
- **Rate Limiting** - Configurable per-client limits
- **Client Dashboard** - Visual client cards with gradients
- **Access Control** - Manage multiple API clients

### 🎯 Landing Page

- **Hero Section** - Eye-catching spotlight effects
- **Features Grid** - Bento grid layout showcasing capabilities
- **Pricing Tables** - Clear pricing with multiple plans
- **Testimonials** - Social proof section
- **FAQ Section** - Interactive accordion
- **CTA Sections** - Multiple conversion points
- **Professional Footer** - Complete with social links

## 🏗️ Tech Stack

### Frontend

- **React 19** - Latest React with modern hooks
- **Vite** - Lightning-fast build tool
- **TailwindCSS 4** - Utility-first CSS framework
- **Shadcn UI** - Beautiful component library
- **Aceternity UI** - Modern UI components
- **Recharts** - Powerful charting library
- **React Router 7** - Client-side routing
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons

### Backend

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **PostgreSQL 16** - Relational database
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🚀 Quick Start

### Prerequisites

- Docker Desktop installed and running
- Node.js 20+ (for local development)
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Pratham-Prog861/api-usage-analytics.git
cd api-usage-analytics
```

### 2️⃣ Start with Docker (Recommended)

**Start PostgreSQL and Backend:**

```bash
docker-compose up -d
```

This will:

- Start PostgreSQL on port 5432
- Start the backend API on port 5000
- Automatically initialize the database with required tables
- Set up networking between containers

**Verify services are running:**

```bash
docker-compose ps
```

You should see:

```bash
NAME                      STATUS
api_analytics_db          Up
api_analytics_server      Up
```

### 3️⃣ Start the Frontend

```bash
cd client
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4️⃣ Access the Application

- **Landing Page**: http://localhost:5173
- **Dashboard**: http://localhost:5173/dashboard
- **Backend API**: http://localhost:5000

## 📝 Environment Setup

### Backend (.env)

Create `server/.env`:

```env
DATABASE_URL=postgresql://admin:admin123@postgres:5432/api_analytics
PORT=5000
```

### Frontend (.env)

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## 🐳 Docker Commands

### Start services

```bash
docker-compose up -d
```

### Stop services

```bash
docker-compose down
```

### View logs

```bash
docker-compose logs -f
```

### Restart services

```bash
docker-compose restart
```

### Rebuild and start

```bash
docker-compose up -d --build
```

### Stop and remove volumes (clean slate)

```bash
docker-compose down -v
```

## 📦 Manual Setup (Without Docker)

### 1. Setup PostgreSQL

Install PostgreSQL 16 and create a database:

```sql
CREATE DATABASE api_analytics;
```

### 2. Initialize Database

Run the SQL script:

```bash
psql -U your_user -d api_analytics -f server/src/db/init.sql
```

### 3. Start Backend

```bash
cd server
npm install
npm run dev
```

### 4. Start Frontend

```bash
cd client
npm install
npm run dev
```

## 🔑 Getting Started with the App

### 1. Create Your First Client

1. Navigate to **Dashboard** → **Clients**
2. Click "New Client"
3. Enter client name and rate limit
4. Copy the generated API key

### 2. Set Your API Key

1. Go to **Settings**
2. Paste your API key
3. Click "Save"

### 3. Track API Usage

Use the middleware in your API:

```javascript
// Your API application
app.use(
  "/your-api",
  verifyApiKey, // Add API key verification
  rateLimiter, // Add rate limiting
  trackRequest // Track the request
);
```

### 4. View Analytics

- **Dashboard**: Overview of all metrics
- **Analytics**: Detailed charts and insights
- **Clients**: Manage your API clients

## 📊 Database Schema

```sql
-- API Clients
CREATE TABLE api_clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    api_key VARCHAR(255) UNIQUE NOT NULL,
    rate_limit INTEGER DEFAULT 60,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- API Usage Tracking
CREATE TABLE api_usage (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES api_clients(id) ON DELETE CASCADE,
    endpoint VARCHAR(255) NOT NULL,
    method VARCHAR(10) NOT NULL,
    status_code INTEGER NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Pages Overview

### Landing Page (`/`)

- Hero section with spotlight effects
- Features showcase with Bento grid
- Pricing tables
- Testimonials
- FAQ section
- CTA sections
- Professional footer

### Dashboard (`/dashboard`)

- Real-time statistics cards
- Usage chart (last 7 days)
- Success rate monitoring
- Error tracking

### Analytics (`/analytics`)

- Detailed charts and graphs
- Request method distribution
- Status code breakdown
- Hourly patterns
- Top endpoints
- Performance metrics

### Clients (`/clients`)

- Visual client cards with gradients
- API key management
- Rate limit configuration
- Create new clients
- Client statistics table

### Settings (`/settings`)

- API key configuration
- Notification preferences
- Security settings
- Appearance customization
- API configuration

## 🎯 API Endpoints

### Client Management

- `GET /clients` - Get all clients
- `POST /clients` - Create new client

### Analytics

- `GET /analytics/usage` - Get usage statistics
- `GET /analytics/top-endpoints` - Get top endpoints
- `GET /analytics/dashboard-stats` - Get dashboard statistics

### Tracking

- `POST /track` - Track API request (with API key)

## 🔒 Security Features

- API key authentication
- Rate limiting per client
- PostgreSQL injection protection
- CORS configuration
- Environment variable protection

## 🎨 UI Components

### Shadcn UI

- Button, Card, Dialog, Table
- Form elements (Input, Select, Switch)
- Navigation (Tabs, Sidebar)
- Feedback (Badge, Skeleton, Toast)

### Aceternity UI

- Spotlight effects
- Text generate effect
- Bento grid layouts
- Background gradients
- Smooth animations

## 📱 Responsive Design

The entire application is fully responsive:

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🚀 Production Deployment

### Build Frontend

```bash
cd client
npm run build
```

### Deploy Backend

Update environment variables for production:

```env
DATABASE_URL=your_production_db_url
PORT=5000
NODE_ENV=production
```

### Docker Production

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 Documentation

- Full API documentation available
- Component library reference
- Deployment guides

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Shadcn UI](https://ui.shadcn.com/) - Beautiful component library
- [Aceternity UI](https://ui.aceternity.com/) - Modern UI components
- [Recharts](https://recharts.org/) - Charting library
- [Lucide Icons](https://lucide.dev/) - Beautiful icons

## 🗺️ Roadmap

- [ ] WebSocket support for real-time updates
- [ ] Email notifications
- [ ] Advanced filtering and search
- [ ] Export data to CSV/PDF
- [ ] API versioning
- [ ] Multi-language support
- [ ] Custom dashboards
- [ ] Team collaboration features

---

**Built with ❤️ using React, Node.js, PostgreSQL, and Docker**
