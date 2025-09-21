# Collaborative Project Management Server

A comprehensive Node.js/Express backend server for collaborative project management applications.

## Features

- **User Authentication & Authorization**: JWT-based authentication with refresh tokens
- **Team Management**: Create and manage teams with role-based permissions
- **Project Collaboration**: Project creation, member management, and contribution tracking
- **Real-time Chat**: Team and project-based messaging system
- **File Upload**: Secure file upload and management
- **Recommendation System**: AI-powered project and team recommendations
- **Rate Limiting**: Protection against abuse and spam
- **Email Notifications**: Automated email notifications for important events
- **Analytics**: Project and team analytics and insights
- **Comprehensive Testing**: Unit and integration tests with Jest

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi schema validation
- **File Upload**: Multer
- **Email**: Nodemailer with SendGrid support
- **Testing**: Jest with Supertest
- **Security**: Helmet, CORS, Rate limiting

## Project Structure

```
server/
├── app.js                 # Main application entry point
├── package.json          # Dependencies and scripts
├── .env.example          # Environment variables template
├── jest.config.js        # Jest testing configuration
├── controllers/          # Request handlers
│   ├── authController.js
│   ├── userController.js
│   ├── teamController.js
│   ├── projectController.js
│   ├── chatController.js
│   └── recommendationController.js
├── models/               # Database schemas
│   ├── User.js
│   ├── Team.js
│   ├── Project.js
│   ├── Chat.js
│   ├── Contribution.js
│   └── index.js
├── routes/               # API route definitions
│   ├── auth.js
│   ├── users.js
│   ├── teams.js
│   ├── projects.js
│   ├── chat.js
│   ├── recommendations.js
│   └── index.js
├── services/             # Business logic layer
│   ├── authService.js
│   ├── recommendationService.js
│   ├── analyticsService.js
│   └── emailService.js
├── middlewares/          # Custom middleware
│   ├── auth.js
│   ├── authorization.js
│   ├── validation.js
│   ├── rateLimiter.js
│   ├── upload.js
│   ├── errorHandler.js
│   └── index.js
├── utils/                # Utility functions
│   ├── dateUtils.js
│   ├── notifications.js
│   └── helpers.js
├── config/               # Configuration files
│   ├── database.js
│   ├── jwt.js
│   └── index.js
├── tests/                # Test files
│   ├── unit/
│   ├── integration/
│   ├── helpers/
│   └── setup.js
└── uploads/              # File upload directory
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or use MongoDB Atlas.

5. **Run the application**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

### Required Variables
- `JWT_SECRET`: Secret key for JWT token generation
- `JWT_REFRESH_SECRET`: Secret key for refresh token generation
- `MONGODB_URI`: MongoDB connection string

### Optional Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production/test)
- `EMAIL_*`: Email service configuration
- `CORS_ORIGIN`: Allowed CORS origins
- `UPLOAD_DIR`: File upload directory

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/search` - Search users
- `GET /api/users/:id` - Get user by ID

### Teams
- `GET /api/teams` - Get user teams
- `POST /api/teams` - Create new team
- `GET /api/teams/:id` - Get team details
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team
- `POST /api/teams/:id/members` - Add team member
- `DELETE /api/teams/:id/members/:userId` - Remove team member

### Projects
- `GET /api/projects` - Get user projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add project member
- `POST /api/projects/:id/contributions` - Add contribution

### Chat
- `GET /api/chat/:type/:id` - Get chat messages
- `POST /api/chat/:type/:id` - Send message
- `PUT /api/chat/messages/:id` - Update message
- `DELETE /api/chat/messages/:id` - Delete message

### Recommendations
- `GET /api/recommendations/projects` - Get project recommendations
- `GET /api/recommendations/teams` - Get team recommendations
- `GET /api/recommendations/users` - Get user recommendations

## Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: Joi schema validation for all inputs
- **CORS Protection**: Configurable cross-origin resource sharing
- **Helmet Security**: Security headers and protection
- **File Upload Security**: Type and size validation for uploads

## Error Handling

The application includes comprehensive error handling:
- Custom error classes for different error types
- Global error handler middleware
- Detailed error logging
- User-friendly error responses

## Logging

The application uses Morgan for HTTP request logging:
- Development: Detailed logging with colors
- Production: Combined format for log aggregation
- Test: Minimal logging to reduce noise

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.