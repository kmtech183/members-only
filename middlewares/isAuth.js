// Check if user is authenticated
const isAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/auth/login");
};

// Check if user is a member (includes isAuth)
const isMember = (req, res, next) => {
  if (req.isAuthenticated() && req.user.is_member) {
    return next();
  }
  res.status(403).render("error", {
    title: "Access Denied",
    message: "You need to be a member to view this page. Join the club!",
  });
};

module.exports = { isAuth, isMember };
