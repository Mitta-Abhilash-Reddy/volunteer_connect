# Volunteer Connect Platform

A full-stack MERN application connecting volunteers with organizations for meaningful community engagement.

## 🚀 Features

### Core Features
- **Multi-role Authentication**: Volunteer, Organization, and Admin roles with JWT-based auth
- **Event Management**: Create, browse, search, and filter volunteer events
- **Registration System**: Volunteers can register for events, organizations can manage registrations
- **Dashboard**: Role-specific dashboards with analytics and management tools
- **Real-time Messaging**: Socket.io-based messaging between users
- **Profile Management**: Complete profile setup for volunteers and organizations

### Volunteer Features
- Browse and search events with advanced filters
- Register for events and manage registrations
- Track volunteer hours and view certificates
- Save favorite events
- Message organizations

### Organization Features
- Create and manage events
- Approve/reject volunteer registrations
- Track attendance and volunteer hours
- Export volunteer lists (CSV)
- View analytics and reports

### Admin Features
- Approve new organizations
- Moderate events
- Manage users (block/unblock)
- View platform analytics

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS + DaisyUI
- React Router v6
- Axios for API calls
- Socket.io Client for real-time features

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.io for real-time communication
- Google OAuth support

## 📁 Project Structure

```
volunteer-connect/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context (Auth)
│   │   ├── services/       # API services
│   │   └── App.jsx
│   └── package.json
│
└── server/                 # Express backend
    ├── controllers/        # Route controllers
    ├── models/            # Mongoose models
    ├── routes/            # API routes
    ├── middleware/        # Auth middleware
    ├── config/            # Configuration
    ├── utils/             # Utility functions
    └── server.js
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd volunteer-connect
```

2. **Install backend dependencies**
```bash
cd server
npm install
```

3. **Install frontend dependencies**
```bash
cd ../client
npm install
```

4. **Environment Setup**

Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/volunteer-connect
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FRONTEND_URL=http://localhost:5173
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

5. **Start the development servers**

Backend (from `server/` directory):
```bash
npm run dev
```

Frontend (from `client/` directory):
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Events
- `GET /api/events` - Get all events (with filters)
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (org/admin)
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/events/:id/register` - Register for event
- `DELETE /api/events/:id/register` - Cancel registration

### Organization
- `GET /api/org/dashboard` - Get org dashboard
- `GET /api/org/events/:id/registrations` - Get event registrations
- `PUT /api/org/registrations/:id` - Update registration status
- `PUT /api/org/registrations/:id/attendance` - Track attendance
- `GET /api/org/events/:id/export` - Export registrations CSV

### Admin
- `GET /api/admin/dashboard` - Get admin dashboard
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/approveOrg/:id` - Approve organization
- `PUT /api/admin/users/:id/block` - Block/unblock user
- `GET /api/admin/events` - Get all events
- `PUT /api/admin/events/:id/approve` - Approve event

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token is stored in localStorage
3. Token is sent with each API request via Authorization header
4. Protected routes check for valid token and user role

## 🎨 UI Components

Built with Tailwind CSS and DaisyUI components:
- Responsive design
- Modern, clean interface
- Role-based navigation
- Toast notifications

## 🚢 Deployment

### Frontend (Vercel)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables

### Backend (Render/Railway)
1. Connect GitHub repository
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables
5. Use MongoDB Atlas for database

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@volunteerconnect.com or open an issue.

