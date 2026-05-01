const { Message, User } = require("../models");
const { body, validationResult, matchedData } = require("express-validator");

// Get all messages for homepage
// In controllers/messageController.js
exports.getAllMessages = async (req, res) => {
  try {
    const messages = await Message.findAllWithAuthors();
    const showAuthor = req.user && req.user.is_member;

    // Just render the page - layout will be applied automatically
    res.render("index", {
      title: "Home",
      messages,
      showAuthor,
      isMember: req.user?.is_member || false,
      currentUser: req.user,
      isLoggedIn: req.isAuthenticated(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).render("error", {
      title: "Error",
      message: "Error loading messages",
    });
  }
};

// Show new message form
exports.getNewMessage = (req, res) => {
  res.render("new-message", {
    title: "Create Message",
    errors: null,
    formData: {},
  });
};

// Create new message
exports.postNewMessage = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("text").trim().notEmpty().withMessage("Message text is required"),

  async (req, res) => {
    const errors = validationResult(req);
    // const { title, text } = req.body;

    if (!errors.isEmpty()) {
      return res.render("new-message", {
        title: "Create Message",
        errors: errors.array(),
        // formData: { title, text },
        formData: req.body,
      });
    }

    try {
      const { title, text } = matchedData(req);
      await Message.create({
        title,
        text,
        userId: req.user.id,
      });
      res.redirect("/");
    } catch (err) {
      console.error(err);
      res
        .status(500)
        .render("error", { title: "Error", message: "Error creating message" });
    }
  },
];

// Delete message (admin only)
exports.deleteMessage = async (req, res) => {
  if (!req.user || !req.user.is_admin) {
    return res.status(403).render("error", {
      title: "Access Denied",
      message: "Admin access required",
    });
  }

  try {
    await Message.deleteById(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .render("error", { title: "Error", message: "Error deleting message" });
  }
};
