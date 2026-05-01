const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");

// Homepage - show all messages
router.get("/", messageController.getAllMessages);

// Error page demo
router.get("/error-demo", (req, res) => {
  res.status(500).render("error", {
    title: "Demo Error",
    message: "This is a demo error page",
  });
});

module.exports = router;
