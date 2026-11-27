# Alumni Connect – AI-Powered Alumni Networking Platform

## Project Overview

Alumni Connect is a web-based networking platform designed to bridge the gap between students and alumni. It provides a centralized space for professional networking, mentorship requests, career opportunities, events and announcements.

The platform also integrates Google's Gemini API to provide an AI-powered chatbot that assists users with questions related to alumni networking, mentorship, jobs and events.

## Key Features

- **User Registration and Login:** Allows users to register and log in using email and password.
- **Password Security:** Uses bcrypt to hash passwords before storing them in MongoDB.
- **Alumni Directory:** Displays alumni profiles and provides functionality to connect with alumni.
- **Mentorship Requests:** Allows users to explore mentors and send mentorship requests.
- **Job Opportunities:** Displays available job and internship opportunities and supports job applications.
- **Event Management:** Displays events and allows users to register for events.
- **Announcements:** Provides access to platform-related announcements.
- **AI Chatbot:** Integrates Google's Gemini API to answer questions related to the platform, alumni networking, mentors, jobs and events.
- **Profile Management:** Supports updating user profile information such as name, batch, bio, skills and professional details.

## Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | JavaScript |
| Frontend | HTML, CSS, Bootstrap 5 |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose |
| Authentication | Email/password login, bcrypt |
| AI Integration | Google Gemini API |
| Development Tools | VS Code, Git, GitHub |

## System Architecture

The application follows a client-server architecture.

1. **Frontend:** HTML, CSS, Bootstrap and JavaScript provide the user interface.
2. **Backend:** Node.js and Express.js handle application logic and REST API requests.
3. **Database:** MongoDB stores user profiles, alumni information, jobs, events, mentors and announcements.
4. **Authentication:** Express routes handle registration and login, while bcrypt handles password hashing.
5. **AI Integration:** The Gemini API powers the platform's chatbot through a backend API endpoint.

## AI Integration – Gemini Chatbot

The platform integrates Google's Gemini API to provide an AI-powered conversational assistant.

The chatbot:
- Answers questions about alumni networking.
- Helps users with queries about mentorship and career opportunities.
- Provides information related to jobs and events.
- Uses platform-specific instructions to keep responses relevant to Alumni Connect.

The backend exposes a chat endpoint that sends user messages to the Gemini API and returns generated responses.

## Backend API Overview

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/register` | Register a user |
| POST | `/api/login` | User login |
| GET | `/api/me` | Retrieve user information |
| PUT | `/api/users/:id` | Update user profile |
| GET | `/api/alumni` | Retrieve alumni |
| POST | `/api/alumni/:id/connect` | Connect with alumni |
| GET | `/api/jobs` | Retrieve job opportunities |
| POST | `/api/jobs/:id/apply` | Apply for a job |
| GET | `/api/events` | Retrieve events |
| POST | `/api/events/:id/register` | Register for an event |
| GET | `/api/mentors` | Retrieve mentors |
| POST | `/api/mentors/:id/request` | Send mentorship request |
| GET | `/api/announcements` | Retrieve announcements |
| POST | `/api/chat` | Gemini-powered chatbot |

## Project Structure

```text
alumni-connect/
│
├── app/
│   └── Application pages
│
├── assets/
│   └── css/
│       └── style.css
│
├── models/
│   └── MongoDB models
│
├── index.html
├── login.html
├── register.html
├── server.js
├── seed.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 18 or later)
- MongoDB database
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/toshigoel10/alumni-connect.git
cd alumni-connect
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

### 4. Start the Application

```bash
npm start
```

### 5. Open in Browser

```text
http://localhost:3000
```

## Learning Outcomes

- Developed REST APIs using Node.js and Express.js.
- Integrated MongoDB using Mongoose.
- Implemented user registration and login functionality.
- Used bcrypt for password hashing.
- Integrated an external Generative AI API.
- Worked with client-server architecture and database operations.
- Explored full-stack application development.

## Future Improvements

- Implement stronger token-based authentication and authorization.
- Introduce advanced alumni search and filtering.
- Improve mentor recommendation and matching functionality.
- Add real-time messaging between students and alumni.
- Expand AI-powered career guidance capabilities.

---

**Project Type:** Full-Stack Web Development | Generative AI Integration | Alumni Networking
