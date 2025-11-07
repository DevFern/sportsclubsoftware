# Getting Started Guide

Welcome to SportsClub! This guide will help you get up and running quickly.

## Quick Start (Docker - Recommended)

The fastest way to try SportsClub:

```bash
# Clone the repository
git clone <repository-url>
cd sportsclubsoftware

# Copy environment file
cp .env.example .env

# Start with Docker
docker-compose up -d

# Wait a minute for services to start, then visit:
# http://localhost - Frontend
# http://localhost:3000/api - Backend API
```

## Development Setup

### Prerequisites

- Node.js 18 or higher
- PostgreSQL 14 or higher
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your database in `.env`:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/sportsclub
```

5. Run database migrations:
```bash
npx prisma migrate dev
npx prisma generate
```

6. Start development server:
```bash
npm run dev
```

Backend will be running on http://localhost:3000

### Frontend Setup

1. In a new terminal, navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure API URL in `.env`:
```
VITE_API_URL=http://localhost:3000/api
```

5. Start development server:
```bash
npm run dev
```

Frontend will be running on http://localhost:5173

## First Steps

### 1. Create Your Account

1. Visit http://localhost:5173
2. Click "Create a new account"
3. Fill in your information
4. Check console logs for verification link (email not configured yet)

### 2. Create an Organization

1. After login, go to Organizations
2. Click "Create Organization"
3. Fill in details about your sports organization
4. Save and you're ready to go!

### 3. Create a Team

1. Navigate to Teams
2. Click "Create Team"
3. Select your organization
4. Add team details (name, age group, division)
5. Add team members

### 4. Schedule an Event

1. Go to Events
2. Click "Create Event"
3. Choose event type (practice, game, etc.)
4. Set date, time, and location
5. Assign teams
6. Save and notify team members

## Configuration

### Email Setup (Optional)

To enable email notifications:

1. Get SMTP credentials (Gmail, SendGrid, etc.)
2. Update backend `.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Payment Setup (Optional)

To enable Stripe payments:

1. Create a Stripe account
2. Get API keys from Stripe Dashboard
3. Update `.env` files:

Backend:
```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Frontend:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Common Tasks

### Adding Team Members

1. Go to Team Details
2. Click "Add Member"
3. Search for user by email
4. Assign role (Player, Coach, Manager)
5. Set jersey number (optional)

### Sending Messages

1. Navigate to Messages
2. Click "New Message"
3. Select recipients
4. Write your message
5. Set priority if needed
6. Send

### Recording Attendance

1. Find the event
2. Click on event details
3. Go to Attendance tab
4. Mark each member as Present/Absent/Late
5. Save

### Creating Registration Forms

1. Go to Organizations
2. Select your organization
3. Navigate to Registrations
4. Click "Create Form"
5. Add custom fields
6. Set fees and deadlines
7. Publish

## Troubleshooting

### Database Connection Error

Make sure PostgreSQL is running:
```bash
# Check if postgres is running
pg_isready

# Start postgres (macOS)
brew services start postgresql

# Start postgres (Linux)
sudo service postgresql start
```

### Port Already in Use

If port 3000 or 5173 is already in use:

1. Find and kill the process:
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

2. Or change the port in `.env` or `vite.config.ts`

### Prisma Errors

Reset database if needed:
```bash
cd backend
npx prisma migrate reset
npx prisma generate
```

### Frontend Won't Start

Clear node_modules and reinstall:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- Read the [Features Documentation](FEATURES.md)
- Check out the [API Documentation](API.md)
- Review the [Deployment Guide](DEPLOYMENT.md)
- Join our community (add link)
- Report issues on GitHub

## Support

- Documentation: `/docs` folder
- Issues: GitHub Issues
- Community: (add Discord/Slack link)
- Email: (add support email)

## Tips

1. **Use Docker for simplicity** - Handles all dependencies
2. **Enable email early** - Better user experience
3. **Backup regularly** - Especially the database
4. **Keep secrets safe** - Never commit `.env` files
5. **Update regularly** - Stay on latest version

Happy coaching!
