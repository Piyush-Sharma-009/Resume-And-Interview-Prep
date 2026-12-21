# AI Resume Analyzer & Interview Preparation

An AI-powered web application that analyzes resumes against job descriptions and generates personalized interview preparation plans using Google's Gemini AI.

## Features

- User registration and login with JWT authentication.
- Resume upload (PDF) or manual profile description.
- AI-powered resume analysis and job match score.
- Technical and behavioral interview questions.
- Skill gap analysis and personalized preparation roadmap.
- ATS-friendly resume generation and PDF download.
- Save and access previous interview reports.

## Tech Stack

- **Frontend:** React.js, Vite, React Router, Axios, SCSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **AI:** Google Gemini API
- **Authentication:** JWT, bcrypt, Cookie Parser
- **PDF Processing:** pdf-parse, Puppeteer
## Prerequisites

Make sure you have the following installed or configured:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or local MongoDB
- Google Gemini API key
## Installation & Setup

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd resume-and-interview-prep
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
NODE_ENV=development
CORS_ORIGINS=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside the `Frontend` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

### Deployment environment variables

Configure the backend deployment (for example, in Render's environment settings) with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
NODE_ENV=production
CORS_ORIGINS=https://your-frontend-domain.example,https://your-vercel-preview.vercel.app
```

`CORS_ORIGINS` is optional when using the default frontend at
`https://resume-interview-prep-ten.vercel.app`. For any other frontend domain,
set it to the exact origin(s), comma-separated, with no trailing slash.

Configure the frontend deployment with:

```env
VITE_API_URL=https://your-backend-domain.example
```

## Project Structure

```text
resume-and-interview-prep/
├── Backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
│
├── Frontend/
│   └── src/
│       ├── features/
│       ├── App.jsx
│       ├── app.routes.jsx
│       └── main.jsx
│
└── README.md
```

## Author

**Piyush Sharma**

B.Tech Computer Science & Engineering

