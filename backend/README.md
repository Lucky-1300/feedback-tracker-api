# Feedback Tracker API

A Node.js Express API for managing user feedback with MongoDB integration.

## Features

- User authentication with JWT tokens
- Feedback submission and management
- MongoDB database integration
- Error handling middleware
- Request logging
- Environment configuration support

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or remote instance)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/feedback-tracker
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 5000 by default.

## Project Structure

```
backend/
├── app.js                    # Main application file
├── config/
│   └── db.js               # MongoDB connection setup
├── controllers/
│   ├── authController.js   # Authentication logic
│   └── feedbackController.js # Feedback management logic
├── middleware/
│   ├── authMiddleware.js   # JWT authentication
│   ├── errorMiddleware.js  # Error handling
│   └── loggerMiddleware.js # Request logging
├── models/
│   ├── User.js            # User schema
│   └── Feedback.js        # Feedback schema
└── routes/
    ├── authRoutes.js      # Authentication endpoints
    └── feedbackRoutes.js  # Feedback endpoints
```

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user and get JWT token

### Feedback Routes (`/api/feedback`)
- `GET /` - Get all feedback
- `POST /` - Create new feedback
- `GET /:id` - Get specific feedback by ID
- `PUT /:id` - Update feedback by ID
- `DELETE /:id` - Delete feedback by ID

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/feedback-tracker` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment (development/production) | `development` |

## Dependencies

- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT authentication
- `dotenv` - Environment variable management
- `nodemon` - Development server with auto-reload

## Error Handling

The API includes comprehensive error handling middleware that:
- Catches and logs errors
- Returns consistent error responses
- Validates request data
- Handles MongoDB connection errors

## Logging

Request logging middleware tracks:
- HTTP method
- Request path
- Response status
- Timestamp

## Development

Use `npm run dev` for development with automatic restart on file changes via nodemon.

## License

MIT
