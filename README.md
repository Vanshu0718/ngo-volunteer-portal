# NGO Volunteer & Intern Registration Portal

A full-stack web application for NGOs to manage and track volunteer and intern registrations. The system consists of a user-facing registration form and a protected admin dashboard for managing submissions.

## 📌 Features

### User Side
- Submit registration as a **Volunteer** or **Intern**
- Fields: Name, Email, Phone, Role, and Message
- Real-time toast notifications on form submission
- Form validations

### Admin Dashboard
- Admin login authentication with token-based access
- Dashboard shows:
  - Total number of registrations
  - Count of Volunteers and Interns
- Search functionality to filter by name or email
- Delete individual records
- Real-time pie chart showing distribution of Volunteers and Interns
- Responsive design for all screen sizes
- Smooth UI animations using Framer Motion

---

## ⚙️ Tech Stack Used

### Frontend
- React with Vite
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- Lucide React Icons
- Axios (for API communication)
- Recharts (for charts)
- React Hot Toast (notifications)

### Backend
- Node.js + Express.js
- MongoDB Atlas (Cloud Database)
- Mongoose (ODM for MongoDB)
- CORS + dotenv

---

## 🛠 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ngo-volunteer-portal.git
cd ngo-volunteer-portal
```

### 2. Backend Setup

```bash
cd backend
npm install
# Add your MongoDB connection string in a `.env` file
npm run dev
```

**.env File Format:**
```
PORT=5000
MONGO_URI=your_mongodb_connection_url
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 🙋‍♂️ Developer

- **Name**: Vansh Pratap Singh Bhadoriya
- **Role**: Full Stack Developer (Frontend Focused)
- **Project Type**: Internship Submission

---

## 📃 License

This project is open-source and available under the [MIT License](LICENSE).