require("dotenv/config");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const pgSession = require("connect-pg-simple")(session);
const expressLayouts = require("express-ejs-layouts");
const path = require("path");
const pool = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const messageRoutes = require("./routes/messageRoutes");
const pageRoutes = require("./routes/pageRoutes");

const app = express();

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts); // ADD THIS - enables layouts
app.set("layout", "layout"); // ADD THIS - sets default layout file

// Middleware (same as before)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Session configuration with PostgreSQL store

app.use(
  session({
    store: new pgSession({
      pool: pool,
      tableName: "session",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" ? true : false,
    },
  }),
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());
require("./config/passport")(passport);

// Make user data available to all views
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.isLoggedIn = req.isAuthenticated();
  res.locals.messages = req.session.messages || []; // Make messages available to all views
  next();
});

// Clear messages after they've been displayed
app.use((req, res, next) => {
  if (req.session.messages) {
    res.locals.messages = req.session.messages;
    delete req.session.messages;
  }
  next();
});

// Routes
app.use("/", pageRoutes);
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/messages", messageRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("error", {
    title: "404 - Page Not Found",
    message: "The page you are looking for does not exist.",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("error", {
    title: "500 - Server Error",
    message: "Something went wrong on our end.",
  });
});

const PORT = process.env.PORT || 3000;
// START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
