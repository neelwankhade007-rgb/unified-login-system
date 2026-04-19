require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const session = require("express-session");

const app = express();

// ================= DEBUG (ENV CHECK) =================
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

// ================= PASSPORT CONFIG =================
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
},
    (accessToken, refreshToken, profile, done) => {
        return done(null, profile);
    }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

// ================= ROUTES =================

// Test route
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

// Normal login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    console.log("Received:", username, password);

    if (username === "admin" && password === "1234") {
        return res.json({ success: true, username });
    } else {
        return res.status(401).json({
            success: false,
            message: "Invalid Credentials"
        });
    }
});

// ================= GOOGLE AUTH =================

// Step 1: Redirect to Google
app.get("/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Callback
app.get("/auth/google/callback",
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {

        // 🔥 Debug full profile
        console.log("Profile:", req.user);

        // Extract useful data safely
        const user = {
            name: req.user.displayName,
            email: req.user.emails?.[0]?.value || "No email"
        };

        console.log("Google User:", user);

        // Redirect to frontend with user data
        const redirectURL = `http://localhost:${PORT}/dashboard.html?name=${encodeURIComponent(user.name)}`;

        res.redirect(redirectURL);
    }
);

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("\n==============================");
    console.log("🚀 Backend Server Started");
    console.log(`👉 Open: http://localhost:${PORT}`);
    console.log("==============================\n");
});