# SportsClub - Open Source Sports Management Platform

A comprehensive, free, and open-source alternative to TeamLinkt, TeamSnap, and other sports club management software.

## Features

### Core Management
- Multi-organization/club support
- Team & roster management
- Member profiles with roles (admin, coach, player, parent, volunteer)
- Season management
- Age group/division management

### Registration & Payments
- Online registration forms
- Payment processing (Stripe integration)
- Fee tracking and invoicing
- Refund management
- Payment plans
- Digital waiver/document signing

### Scheduling & Calendar
- Practice scheduling with conflict detection
- Game scheduling
- Event management
- Field/facility allocation
- Drag-and-drop calendar interface
- iCal integration
- RSVP & availability tracking

### Communication
- Direct messaging
- Group announcements
- Email notifications
- SMS alerts (optional)
- Push notifications (PWA)
- Photo/video sharing
- Document repository

### Tournament & League Management
- Bracket generation (single/double elimination, round-robin)
- Standings & rankings
- Live scoring
- Statistics tracking
- Match reporting

### Additional Features
- Attendance tracking with check-in
- Volunteer management & scheduling
- Equipment/inventory tracking
- Player evaluations & performance tracking
- Financial reports & analytics
- Mobile-responsive Progressive Web App
- Multi-language support
- Secure file storage

## Technology Stack

- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Frontend**: React + TypeScript + Tailwind CSS
- **Mobile**: Progressive Web App (PWA)
- **Authentication**: JWT + bcrypt
- **Payment**: Stripe integration
- **Email**: Nodemailer
- **Real-time**: Socket.io
- **Deployment**: Docker + Docker Compose

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sportsclubsoftware
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Configure environment variables:
```bash
# Copy example env files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

5. Set up the database:
```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

6. Start the development servers:

Backend:
```bash
cd backend
npm run dev
```

Frontend (in a new terminal):
```bash
cd frontend
npm run dev
```

### Docker Deployment

```bash
docker-compose up -d
```

## Configuration

Edit the `.env` files in both `backend` and `frontend` directories:

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/sportsclub
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=your-stripe-key
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000
VITE_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## Documentation

Full documentation is available in the `/docs` directory.

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

For issues and questions, please open a GitHub issue.

## Roadmap

- [ ] Mobile native apps (iOS/Android)
- [ ] Advanced analytics dashboard
- [ ] AI-powered scheduling optimization
- [ ] Integrated video analysis
- [ ] Multi-sport support enhancements
- [ ] API for third-party integrations

---

Built with love for the sports community
