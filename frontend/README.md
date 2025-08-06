# NGO Volunteer & Intern Registration Portal

A full-stack web application for registering volunteers and interns for an NGO, built with React, Vite, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB.

## Features
- Home page with mission statement and call-to-action
- Registration form with validation
- About Us page with NGO details
- Admin login and dashboard with search/filter and delete functionality
- Responsive design with modern UI
- Animations and toast notifications

## Tech Stack
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Axios, React Hook Form
- **Backend**: Node.js, Express, MongoDB
- **Deployment**: Netlify (frontend), Render (backend)

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- Git

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory with:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with:
   ```env
   MONGO_URI=mongodb://localhost:27017/ngo-portal
   PORT=5000
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

### Deployment
- **Frontend (Netlify)**:
  1. Push the `frontend` directory to a Git repository.
  2. Connect the repository to Netlify.
  3. Set the environment variable `VITE_API_URL` to your backend URL (e.g., https://your-backend-url.onrender.com).
  4. Deploy using the `netlify.toml` configuration.
- **Backend (Render)**:
  1. Push the `backend` directory to a Git repository.
  2. Connect the repository to Render.
  3. Set the environment variables `MONGO_URI` and `PORT`.
  4. Deploy as a Node.js web service.

## Live Demo
- Frontend: [Insert Netlify URL here]
- Backend: [Insert Render URL here]

## Notes
- The admin password is hardcoded as `admin123` for simplicity.
- Replace the MongoDB URI with your own (e.g., MongoDB Atlas).
- Ensure CORS settings in the backend match your frontend URL in production.

## License
MIT