# Deployment Guide

## Quick Start with Docker

The easiest way to deploy SportsClub is using Docker Compose.

### Prerequisites

- Docker and Docker Compose installed
- Domain name (optional but recommended)
- SSL certificate (recommended for production)

### Steps

1. Clone the repository:
```bash
git clone <your-repo-url>
cd sportsclubsoftware
```

2. Copy and configure environment variables:
```bash
cp .env.example .env
# Edit .env with your settings
```

3. Start the application:
```bash
docker-compose up -d
```

4. The application will be available at:
   - Frontend: http://localhost
   - Backend API: http://localhost:3000
   - Database: localhost:5432

## Production Deployment

### Environment Variables

**Required:**
- `JWT_SECRET` - Secret key for JWT tokens (generate a strong random string)
- `JWT_REFRESH_SECRET` - Secret key for refresh tokens
- `DATABASE_URL` - PostgreSQL connection string

**Optional:**
- `STRIPE_SECRET_KEY` - For payment processing
- `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` - For email notifications

### Using a Custom Domain

1. Update `.env`:
```bash
CORS_ORIGIN=https://yourdomain.com
VITE_API_URL=https://yourdomain.com/api
```

2. Set up reverse proxy (nginx example):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

3. Add SSL with Let's Encrypt:
```bash
sudo certbot --nginx -d yourdomain.com
```

## Manual Deployment

### Backend

```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run build
# Serve the dist/ folder with nginx or any static server
```

### Database

Set up PostgreSQL and create a database:
```sql
CREATE DATABASE sportsclub;
```

## Hosting Providers

### Recommended Options

1. **DigitalOcean** - App Platform or Droplet
2. **AWS** - EC2, RDS, and S3
3. **Heroku** - Easy deployment
4. **Vercel** - For frontend
5. **Railway** - Simple deployment

### Example: DigitalOcean Deployment

1. Create a Droplet (Ubuntu 22.04)
2. Install Docker and Docker Compose
3. Clone repository and configure
4. Run `docker-compose up -d`
5. Configure firewall and SSL

## Database Backups

Schedule regular backups:

```bash
# Backup
docker exec sportsclub-postgres pg_dump -U postgres sportsclub > backup.sql

# Restore
docker exec -i sportsclub-postgres psql -U postgres sportsclub < backup.sql
```

## Monitoring

Consider adding:
- Application monitoring (e.g., Sentry)
- Server monitoring (e.g., New Relic, Datadog)
- Uptime monitoring (e.g., UptimeRobot)
- Log aggregation (e.g., LogDNA, Papertrail)

## Scaling

For high traffic:
1. Use load balancer
2. Scale backend horizontally
3. Use managed PostgreSQL (AWS RDS, DigitalOcean Managed Database)
4. Add Redis for caching
5. Use CDN for static assets

## Security Checklist

- [ ] Change all default secrets and passwords
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Configure rate limiting
- [ ] Enable database backups
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for your domain
- [ ] Set secure HTTP headers
- [ ] Regular security audits

## Troubleshooting

### Database Connection Issues
```bash
docker-compose logs postgres
docker-compose logs backend
```

### Frontend Not Loading
- Check nginx logs
- Verify API_URL is correct
- Check CORS settings

### Email Not Sending
- Verify SMTP credentials
- Check firewall/port 587
- Try different SMTP provider

## Support

For deployment issues, please open a GitHub issue with:
- Your environment details
- Error logs
- Steps to reproduce
