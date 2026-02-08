# E-Commerce Social Media App

A full-stack application combining social media and e-commerce functionality. Connect with others, share posts, engage with content, and buy/sell products all in one platform.

## 🌟 Features

### Social Media
- **User Authentication**: Secure JWT-based authentication with password hashing
- **Posts**: Create, share, and discover content
- **Likes System**: Engage with posts through likes
- **Real-time Chat**: WebSocket-powered instant messaging
- **Direct Messages**: Send private messages to other users
- **Notifications**: Stay updated with real-time notifications

### E-Commerce
- **Product Listings**: Browse and create product listings
- **Merchant Dashboard**: Manage your products and store
- **Shopping**: Browse and interact with products
- **Marketplace**: Centralized platform for buying and selling

## 📋 Tech Stack

### Backend
- **Framework**: NestJS 11
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + Passport
- **Real-time**: Socket.io (WebSocket support)
- **Validation**: Zod
- **Security**: bcrypt for password hashing
- **Testing**: Jest
- **Language**: TypeScript

### Frontend
- **Framework**: Next.js 15
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: React Query + Axios
- **Forms**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React
- **Language**: TypeScript

## 📁 Project Structure

```
ecommerce-social-media-app/
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/           # Authentication logic
│   │   │   ├── users/          # User management
│   │   │   ├── posts/          # Post management
│   │   │   ├── likes/          # Likes functionality
│   │   │   ├── messages/       # Direct messaging
│   │   │   └── notification/   # Notifications system
│   │   ├── chat/               # Real-time chat (WebSocket)
│   │   ├── config/             # Configuration files
│   │   ├── database/           # Database setup
│   │   ├── common/             # Shared utilities, guards, pipes
│   │   └── app.module.ts       # Root module
│   └── test/                   # E2E tests
│
└── frontend/
    ├── app/
    │   ├── (auth)/             # Auth pages (login, register)
    │   ├── (marketplace)/      # Marketplace pages
    │   │   ├── chat/           # Chat interface
    │   │   ├── merchants/      # Merchant dashboard
    │   │   └── products/       # Product pages
    │   └── stores/             # Zustand stores
    ├── components/
    │   ├── auth/               # Auth components
    │   ├── chat/               # Chat components
    │   ├── products/           # Product components
    │   ├── ui/                 # Reusable UI components
    │   └── landing/            # Landing page components
    ├── lib/                    # Utilities and helpers
    └── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MongoDB instance running

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Create .env file with:
# PORT=3000
# DATABASE_URL=mongodb://localhost:27017/ecommerce
# JWT_SECRET=your_secret_key

# Run development server
npm run start:dev

# Run tests
npm test

# Run E2E tests
npm run test:e2e
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Access frontend at `http://localhost:3000`

## 🔧 Available Scripts

### Backend

- `npm run start` - Start production server
- `npm run start:dev` - Start development server with auto-reload
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Run ESLint and fix issues
- `npm run format` - Format code with Prettier

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📚 API Documentation

### Main Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

#### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user profile
- `PATCH /users/:id` - Update user profile

#### Posts
- `GET /posts` - Get all posts
- `POST /posts` - Create post
- `GET /posts/:id` - Get post details
- `PATCH /posts/:id` - Update post
- `DELETE /posts/:id` - Delete post

#### Likes
- `POST /likes` - Like a post
- `DELETE /likes/:id` - Unlike a post

#### Messages
- `GET /messages` - Get messages
- `POST /messages` - Send message
- `GET /messages/:userId` - Get conversation with user

#### Chat (WebSocket)
- Real-time messaging via Socket.io

## 🔐 Authentication

The app uses JWT (JSON Web Tokens) for secure authentication:
- Passwords are hashed using bcrypt
- JWT tokens issued upon successful login
- Tokens included in Authorization header for protected routes
- Role-based access control via custom guards

## 💾 Database Schema

MongoDB collections:
- `users` - User profiles and authentication
- `posts` - Social media posts
- `likes` - Post likes
- `messages` - Direct messages
- `notifications` - User notifications
- `products` - E-commerce products
- `chats` - Chat room data

## 🧪 Testing

### Backend
```bash
# Unit tests
npm test

# Watch mode
npm test:watch

# Coverage report
npm test:cov
```

### Frontend
Currently configured with Next.js. Add test scripts as needed.

## 📝 Environment Variables

### Backend (.env)
```
PORT=3000
DATABASE_URL=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=24h
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 🛠️ Development

### Code Standards
- **Language**: TypeScript with strict mode
- **Linting**: ESLint + Prettier
- **Validation**: Zod schemas for runtime validation
- **Testing**: Jest for unit and E2E tests

### Git Workflow
1. Create feature branch from `main`
2. Make changes following code standards
3. Commit with descriptive messages
4. Create pull request for review
5. Merge after approval

## 📦 Deployment

### Backend
Deployable to:
- AWS (EC2, Lambda)
- Heroku
- DigitalOcean
- Docker containers

### Frontend
Deployable to:
- Vercel
- Netlify
- AWS (S3 + CloudFront)
- Docker containers

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

UNLICENSED - Private project

## 👥 Authors

- Development Team

## 📞 Support

For support, please open an issue on the repository.

## 🔄 Version

Current Version: 0.0.1

---

**Last Updated**: February 2026
