# Alumni Connect – AI-Powered Networking Platform

## Project Overview

Alumni Connect is a networking platform designed to bridge the gap between students and alumni by creating opportunities for mentorship, career guidance, job referrals and professional networking.

The platform aims to make alumni-student interactions more accessible through a centralized system with AI integration.

## Objectives

- Connect students with alumni for career guidance and mentorship.
- Provide a platform for sharing job and internship opportunities.
- Support professional networking and referral opportunities.
- Integrate AI-powered capabilities into the platform.

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Frontend:** HTML, CSS, Bootstrap 5, JavaScript
- **Authentication:** JSON Web Tokens (JWT), bcrypt
- **AI Integration:** Gemini API

## Key Features

- **User Authentication:** JWT-based authentication and password hashing using bcrypt.
- **Student-Alumni Networking:** A platform for connecting students and alumni.
- **Career Opportunities:** Support for sharing jobs, internships and referral opportunities.
- **Backend APIs:** REST API development using Node.js and Express.js.
- **Database Management:** MongoDB integration using Mongoose.
- **AI Integration:** Gemini API integration for AI-powered functionality.

## System Architecture

The application follows a client-server architecture:

1. **Frontend:** Provides the user interface and interaction.
2. **Backend:** Handles application logic and API requests using Express.js.
3. **Database:** MongoDB stores application data.
4. **Authentication:** JWT and bcrypt support secure user authentication.
5. **AI Integration:** Gemini API provides the integrated AI functionality.

## Security

- JWT-based authentication.
- Password hashing using bcrypt.
- Backend API-based communication.

## Project Structure

```text
Alumni-Connect/
│
├── frontend/
│   ├── HTML, CSS and JavaScript files
│   └── ...
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── ...
│
└── README.md
```

*Note: Adjust the folder structure above to match the actual repository.*

## How to Run

1. Clone the repository:
   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Configure the required environment variables in a `.env` file, including database credentials, JWT secret and Gemini API key.

5. Start the backend:
   ```bash
   npm start
   ```

6. Run the frontend using the project's configured frontend setup.

## Future Improvements

- Enhance AI-powered career guidance.
- Improve alumni-student matching.
- Add more networking and collaboration features.
- Expand career opportunity discovery.

---

**Note:** Developed as a collaborative project focused on alumni networking, career support and AI integration.
