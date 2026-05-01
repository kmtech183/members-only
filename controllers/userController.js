const { User } = require("../models");
const CodeService = require("../services/codeService");
const { body, validationResult, matchedData } = require("express-validator");

// Show join club form
exports.getJoinClub = (req, res) => {
  if (!req.user) return res.redirect("/auth/login");
  res.render("join-club", { title: "Join the Club", error: null });
};

// Process join club
// exports.postJoinClub = async (req, res) => {
//   const { secretCode } = req.body;

//   if (!req.user) return res.redirect("/auth/login");

//   if (CodeService.validateMemberCode(secretCode)) {
//     const updatedUser = await User.updateMembershipStatus(req.user.id, true);
//     req.user.is_member = updatedUser.is_member;
//     return res.redirect("/");
//   } else {
//     return res.render("join-club", {
//       title: "Join the Club",
//       error: "Invalid secret code. Try again!",
//     });
//   }
// };

//Process Join Club
exports.postJoinClub = [
  body("secretCode").trim().notEmpty().withMessage("Code is required"),

  async (req, res) => {
    if (!req.user) return res.redirect("/auth/login");

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render("join-club", {
        title: "Join the Club",
        error: errors.array()[0].msg,
      });
    }

    try {
      const { secretCode } = matchedData(req);

      if (!CodeService.validateMemberCode(secretCode)) {
        return res.render("join-club", {
          title: "Join the Club",
          error: "Invalid secret code",
        });
      }

      const updatedUser = await User.updateMembershipStatus(req.user.id, true);
      req.user.is_member = updatedUser.is_member;

      return res.redirect("/");
    } catch (err) {
      console.error(err);
      return res.status(500).render("error", {
        message: "Something went wrong",
      });
    }
  },
];

// Show make admin form
exports.getMakeAdmin = (req, res) => {
  if (!req.user) return res.redirect("/auth/login");
  if (!req.user.is_member) {
    return res.render("error", {
      title: "Access Denied",
      message: "You must be a member first before becoming an admin.",
    });
  }
  res.render("make-admin", { title: "Become Admin", error: null });
};

// Process make admin
exports.postMakeAdmin = async (req, res) => {
  const { adminCode } = req.body;

  if (!req.user) return res.redirect("/auth/login");

  if (CodeService.validateAdminCode(adminCode)) {
    const updatedUser = await User.updateAdminStatus(req.user.id, true);
    req.user.is_admin = updatedUser.is_admin;
    return res.redirect("/");
  } else {
    return res.render("make-admin", {
      title: "Become Admin",
      error: "Invalid admin code. Try again!",
    });
  }
};
