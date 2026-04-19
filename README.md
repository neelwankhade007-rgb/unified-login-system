# Unified Login System using OAuth 2.0

A modern, secure, and lightweight authentication system featuring both traditional credentials-based login and Google OAuth 2.0 integration. This project serves as a foundational template for building web applications with a focus on simplicity and visual excellence.

## 🚀 Features

- **Dual Authentication**: Support for both standard username/password login and Google OAuth.
- **Protected Dashboard**: A secure area accessible only to authenticated users.
- **Glassmorphic UI**: High-end aesthetic design with smooth transitions and premium styling.
- **Session Management**: Secure session handling using Express and Passport.js.
- **Responsive Design**: Fully functional across desktop and mobile devices.

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic structure.
- **Vanilla CSS**: Premium gradients, animations, and custom styling (No frameworks).
- **JavaScript (Vanilla)**: Interaction logic and API communication.

### Backend
- **Node.js & Express**: Robust server-side framework.
- **Passport.js**: Authentication middleware for Google OAuth 2.0.
- **Express Session**: For maintaining user state.
- **CORS & Dotenv**: Environment and cross-origin resource management.

---

## 📂 Project Structure

```text
unified-login-system/
├── backend/            # Express server and authentication logic
│   ├── server.js       # Main server entry point
│   ├── .env.example    # Template for environment variables
│   └── package.json    # Backend dependencies/scripts
├── frontend/           # Static frontend files
│   ├── index.html      # Login page
│   ├── dashboard.html  # Post-login user interface
│   ├── styles.css      # Premium custom styles
│   └── script.js       # UI logic and API calls
└── README.md           # Project documentation
```

---

## 💻 Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js** (v14+) and **npm** installed on your machine.

### 2. Clone and Install
Open your terminal and run:
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install
```

### 3. Environment Configuration
Create a `.env` file in the `backend/` directory based on the following template:

```env
PORT=5000
SESSION_SECRET=your_random_secret_string
GOOGLE_CLIENT_ID=your_google_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_secret
```

> [!NOTE]
> To use Google Auth, you must create a project in the [Google Cloud Console](https://console.cloud.google.com/), enable the OAuth 2.0 API, and set the Authorized Redirect URI to `http://localhost:5000/auth/google/callback`.

---

## 🏃 Running the Application

### Development Mode
Runs the server with **nodemon** for automatic restarts on changes:
```bash
cd backend
npm run dev
```

### Production Mode
```bash
cd backend
npm start
```

Once the server is running, the application will be accessible at:
👉 **[http://localhost:5000](http://localhost:5000)**

---

## 🔒 Security Note
This project currently uses a mock credential system for demonstration:
- **Username**: `admin`
- **Password**: `1234`

For production use, ensure you integrate a database (like MongoDB or PostgreSQL) and hash passwords using **bcrypt**.
