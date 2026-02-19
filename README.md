# Netflix-Style Movie Web Application

A full-stack movie web application built with React.js (Vite), Node.js + Express, MongoDB, and JWT authentication. Search and explore movies using the OMDb API.

## 🚀 Features

- **Authentication System**
  - User registration and login
  - JWT-based authentication
  - Password hashing with bcrypt
  - Protected routes

- **Movie Search & Discovery**
  - Search movies using OMDb API
  - Display movies in Netflix-style card format
  - View detailed movie information
  - Responsive dark theme UI

- **User Dashboard**
  - Personalized dashboard after login
  - Search functionality
  - Movie browsing interface

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd "Netflix project 1"
```

### Step 2: Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```bash
cp .env.example .env
```

4. Edit the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/netflix-movies
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

**Note:** 
- If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
- Change `JWT_SECRET` to a strong, random string for production

5. Make sure MongoDB is running:
   - **Local MongoDB**: Start MongoDB service on your system
   - **MongoDB Atlas**: Your connection string should be ready

### Step 3: Frontend Setup

1. Navigate to the client directory (from project root):
```bash
cd ../client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `client` directory:
```bash
cp .env.example .env
```

4. Edit the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 4: Run the Application

#### Terminal 1 - Backend Server:
```bash
cd server
npm start
```
The server will run on `http://localhost:5000`

#### Terminal 2 - Frontend Client:
```bash
cd client
npm run dev
```
The client will run on `http://localhost:5173`

## 📁 Project Structure

```
Netflix project 1/
├── server/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── authController.js   # Auth logic
│   ├── middleware/
│   │   └── auth.js             # JWT middleware
│   ├── models/
│   │   └── User.js             # User schema
│   ├── routes/
│   │   └── authRoutes.js       # Auth routes
│   ├── .env                    # Environment variables
│   ├── .env.example            # Example env file
│   ├── package.json
│   └── server.js               # Express server
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation bar
│   │   │   ├── MovieCard.jsx   # Movie card component
│   │   │   └── PrivateRoute.jsx # Protected route wrapper
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Signup.jsx       # Signup page
│   │   │   ├── Dashboard.jsx    # Main dashboard
│   │   │   └── MovieDetails.jsx # Movie details page
│   │   ├── services/
│   │   │   └── api.js           # API service functions
│   │   ├── App.jsx              # Main app component
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── .env                     # Environment variables
│   ├── .env.example             # Example env file
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🔐 API Endpoints

### Authentication Routes

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - Get current user (Protected)
- `POST /api/auth/logout` - Logout user (Protected)

## 🎨 Features Overview

### Authentication
- Secure password hashing with bcrypt
- JWT tokens stored in HTTP-only cookies
- Form validation and error handling
- Protected routes

### Movie Search
- Real-time movie search using OMDb API
- Debounced search to optimize API calls
- Movie cards with poster, title, year, and type
- Detailed movie view with full information

### UI/UX
- Netflix-inspired dark theme
- Responsive design for all devices
- Loading states and error handling
- Smooth transitions and hover effects

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP-only cookies for token storage
- Input validation
- Protected API routes
- CORS configuration

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check firewall settings if using MongoDB Atlas
- Verify the connection string format

### CORS Errors
- Ensure `CLIENT_URL` in server `.env` matches your frontend URL
- Check that credentials are enabled in API calls

### Authentication Issues
- Clear browser cookies and localStorage
- Verify JWT_SECRET is set in server `.env`
- Check token expiration settings

### Port Already in Use
- Change `PORT` in server `.env` if 5000 is occupied
- Update `VITE_API_URL` in client `.env` accordingly

## 📝 Environment Variables

### Server (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time (default: 7d)
- `CLIENT_URL` - Frontend URL for CORS

### Client (.env)
- `VITE_API_URL` - Backend API URL

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible (Atlas recommended)
3. Update `CLIENT_URL` with production frontend URL

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update `VITE_API_URL` with production backend URL

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### Running in Development Mode

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run dev
```

## 🎯 Next Steps / Future Enhancements

- Add favorite movies functionality
- User profile page
- Movie watchlist
- Rating and reviews
- Movie recommendations
- Advanced filtering and sorting

---

**Note:** Make sure to replace the OMDb API key if you plan to use this in production, as the provided key may have rate limits.
