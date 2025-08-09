# Pickleball GO - Court Booking Platform

A centralized, minimalist booking platform designed to streamline the process of finding and reserving pickleball courts. Built with Node.js/Express backend and React frontend.

## 🎯 Features

### Customer Features
- **Venue & Court Selection**: Browse locations, venues, and court types (Normal, VVIP)
- **Real-time Availability**: Interactive schedule grid with live court availability
- **Secure Booking**: Mandatory upfront payment with automated confirmations
- **Mobile-First Design**: Fully responsive interface optimized for all devices

### Admin Features
- **Real-time Dashboard**: Live occupancy status across all venues
- **Revenue Tracking**: Daily, weekly, and monthly revenue summaries
- **Dynamic Pricing**: Flexible pricing rules for peak/off-peak, weekends, court tiers
- **Manual Management**: Add bookings, block slots for maintenance or events

## 🏗️ Architecture

```
pickleball-go/
├── backend/          # Node.js/Express API server
├── frontend/         # React customer interface
└── admin/           # React admin dashboard
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+
- PostgreSQL 14+

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd pickleball-go
   npm run install:all
   ```

2. **Environment Setup**
   ```bash
   # Backend environment
   cp backend/.env.example backend/.env
   # Edit backend/.env with your database and payment gateway credentials
   
   # Frontend environment
   cp frontend/.env.example frontend/.env
   # Edit frontend/.env with API endpoints
   ```

3. **Database Setup**
   ```bash
   cd backend
   npm run db:migrate
   npm run db:seed
   ```

4. **Start Development Servers**
   ```bash
   npm run dev
   ```

   This starts:
   - Backend API: http://localhost:3001
   - Customer Frontend: http://localhost:3000
   - Admin Dashboard: http://localhost:3002

## 📱 Usage

### Customer Booking Flow
1. Select Location → Venue
2. Choose Date from calendar
3. Select available Court & Time Slot
4. Enter contact details (Name, Email, Phone)
5. Complete payment
6. Receive confirmation email with QR code

### Admin Management
1. Login to admin dashboard
2. View real-time court occupancy
3. Monitor daily revenue
4. Manage pricing rules
5. Add manual bookings or block slots

## 🛠️ Technology Stack

### Backend
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT
- **Payment**: Stripe/PayPal integration
- **Email**: Nodemailer with templates
- **Real-time**: Socket.io for live updates

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Forms**: React Hook Form with Zod validation
- **Calendar**: Custom responsive calendar component
- **Icons**: Lucide React

## 📊 API Endpoints

### Public Endpoints
- `GET /api/locations` - List all locations
- `GET /api/venues/:locationId` - Venues by location
- `GET /api/courts/:venueId` - Courts by venue
- `GET /api/availability` - Real-time court availability
- `POST /api/bookings` - Create new booking
- `POST /api/payments` - Process payment

### Admin Endpoints
- `POST /api/auth/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard data
- `GET /api/admin/revenue` - Revenue analytics
- `PUT /api/admin/pricing` - Update pricing rules
- `POST /api/admin/bookings` - Manual booking creation
- `PUT /api/admin/courts/:id/block` - Block court slots

## 🔧 Development

### Running Tests
```bash
npm run test
npm run test:backend
npm run test:frontend
```

### Building for Production
```bash
npm run build
```

### Database Migrations
```bash
cd backend
npm run db:migrate
npm run db:reset  # Reset database (development only)
```

## 📈 Success Metrics

- **Court Utilization**: Target 20% increase in 6 months
- **Conversion Rate**: >70% booking completion rate
- **Revenue Growth**: Tracked via admin dashboard
- **Manual Work Reduction**: Decrease in phone/walk-in bookings

## 🚀 Deployment

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL=postgresql://username:password@localhost:5432/pickleball_go
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_...
EMAIL_SERVICE_API_KEY=your-email-api-key
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_...
```

### Production Deployment
1. Build the application: `npm run build`
2. Deploy backend to your server
3. Deploy frontend to CDN/static hosting
4. Configure reverse proxy (nginx)
5. Set up SSL certificates
6. Configure monitoring and backups

## 📝 License

This project is proprietary software. All rights reserved.

## 👥 Contributing

This is a private project. For development guidelines, see CONTRIBUTING.md.

---

**Version**: 1.0.0  
**Last Updated**: August 2025 