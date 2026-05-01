const bcrypt = require("bcryptjs");
const { body, validationResult, matchedData } = require("express-validator");
const passport = require("passport");
const { User } = require("../models");

// Show signup form
exports.getSignup = (req, res) => {
  res.render("signup", {
    title: "Sign Up",
    errors: null,
    formData: {},
    messages: [],
  });
};

// Process signup
exports.postSignup = [
  body("firstName").trim().notEmpty().withMessage("First name is required"),
  body("lastName").trim().notEmpty().withMessage("Last name is required"),
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match");
    }
    return true;
  }),

  async (req, res) => {
    const errors = validationResult(req);
    // const { firstName, lastName, email, password } = req.body;

    if (!errors.isEmpty()) {
      return res.render("signup", {
        title: "Sign Up",
        errors: errors.array(),
        // formData: { firstName, lastName, email },
        formData: req.body,
        messages: [],
      });
    }

    try {
      const { firstName, lastName, email, password } = matchedData(req);
      // Check if user already exists using model
      const emailExists = await User.emailExists(email);
      if (emailExists) {
        return res.render("signup", {
          title: "Sign Up",
          errors: [{ msg: "Email already registered" }],
          formData: { firstName, lastName, email },
          messages: [],
        });
      }

      // Hash password and create user using model
      const hashedPassword = await bcrypt.hash(password, 10);
      await User.create({
        firstName,
        lastName,
        email,
        password: hashedPassword,
      });

      // console.log('User created successfully:', email);
      req.session.messages = ["Account created successfully! Please login."];
      res.redirect("/auth/login");
    } catch (err) {
      // console.log("Signup error:", err);
      console.error(err);
      res.status(500).render("error", {
        title: "Error",
        message: "Error creating account. Please try again.",
      });
    }
  },
];

// Show login form
exports.getLogin = (req, res) => {
  // Get messages from session and clear them
  const messages = req.session.messages || [];
  delete req.session.messages;
  res.render("login", {
    title: "Login",
    messages: req.session.messages,
    error: null,
  });
};

// Process login - FIXED VERSION
exports.postLogin = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      // console.error("Login error:", err);
      return next(err);
    }

    if (!user) {
      // Authentication failed
      return res.render("login", {
        title: "Login",
        messages: [],
        error: info.message || "Invalid email or password",
      });
    }

    // Log the user in
    req.logIn(user, (err) => {
      if (err) {
        // console.error("Login session error:", err);
        return next(err);
      }

      // console.log("User logged in successfully:", user.email);
      return res.redirect("/");
    });
  })(req, res, next);
};

// Logout
exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      console.error("Logout error:", err);
      return next(err);
    }
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
        return next(err);
      }
      res.redirect("/");
    });
  });
};
