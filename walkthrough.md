# 🚶 Implementation Walkthrough

This guide will walk you through the steps to implement and configure the **Unified Login System** in your own environment.

## 1. Project Setup

Follow these steps to get your local environment ready:

1.  **Clone the Repository**: Ensure you have a local copy of the code.
2.  **Install Dependencies**: Navigate to the `backend/` folder and run `npm install`.
3.  **Environment File**: Copy `.env.example` to a new file named `.env`.

---

## 2. Google OAuth 2.0 Setup (The Tutorial)

To enable the "Sign in with Google" feature, follow these precise steps:

### Phase A: Google Cloud Console
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  **Create a New Project**: Click the project dropdown and select "New Project". Give it a name like `Unified-Login-Demo`.
3.  **API & Services**: Go to **APIs & Services > OAuth consent screen**.
    - Select **External** and click **Create**.
    - Fill in the required app information (App name, support email, developer contact info). Click **Save and Continue**.
4.  **Create Credentials**: Go to **APIs & Services > Credentials**.
    - Click **+ CREATE CREDENTIALS** and select **OAuth client ID**.
    - Set **Application type** to **Web application**.
    - Under **Authorized redirect URIs**, add:  
      `http://localhost:5000/auth/google/callback`
    - Click **Create**.
5.  **Copy Credentials**: You will see your **Client ID** and **Client Secret**. Copy these values.

### Phase B: Local Configuration
1.  Open the `.env` file in the `backend/` directory.
2.  Paste your credentials:
    ```env
    GOOGLE_CLIENT_ID=your_id_here.apps.googleusercontent.com
    GOOGLE_CLIENT_SECRET=your_secret_here
    ```
3.  Set a random string for `SESSION_SECRET` to secure your sessions.

---

## 3. How the Code Works

### Frontend (`frontend/`)
-   **`index.html`**: The UI entry point. It has two main buttons: a standard login form and a "Login with Google" button.
-   **`script.js`**: Handles the form submission for standard login and redirects to `/auth/google` for Google login.
-   **`styles.css`**: Provides the premium "Glassmorphic" look using CSS variables and modern layout techniques.

### Backend (`backend/`)
-   **`server.js`**:
    -   Uses **Passport.js** to handle the Google OAuth handshake.
    -   Defines the `/login` route for traditional authentication.
    -   Defines the `/auth/google` and `/auth/google/callback` routes.
    -   Redirects to the dashboard on successful login.

---

## 4. Verification Checklist

- [ ] Backend starts without errors (`npm run dev`).
- [ ] Traditional login works with `admin` / `1234`.
- [ ] Google button redirects to the Google account selector.
- [ ] Successfully redirects back to `dashboard.html` after selection.
- [ ] User name is correctly displayed on the dashboard.

---

## 💡 Pro Tips
- **Port Conflict**: If port `5000` is in use, change `PORT` in `.env` and update the redirect URI in Google Console accordingly.
- **Production**: When deploying, change `http://localhost:5000` to your actual domain in `server.js` and Google Console.

---
*Good luck with your implementation!*
