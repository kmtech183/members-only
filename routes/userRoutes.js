const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { isAuth } = require("../middlewares/isAuth");

router.get("/join-club", isAuth, userController.getJoinClub);
router.post("/join-club", isAuth, userController.postJoinClub);
router.get("/make-admin", isAuth, userController.getMakeAdmin);
router.post("/make-admin", isAuth, userController.postMakeAdmin);

module.exports = router;
