const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");
const { isAuth } = require("../middlewares/isAuth");

router.get("/new", isAuth, messageController.getNewMessage);
router.post("/new", isAuth, messageController.postNewMessage);
router.post("/delete/:id", isAuth, messageController.deleteMessage);

module.exports = router;
