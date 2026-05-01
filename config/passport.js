const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const pool = require("./db");

module.exports = (passport) => {
  passport.use(
    new LocalStrategy(
      { usernameField: "email", passReqToCallback: true },
      async (req, email, password, done) => {
        try {
          // console.log("Login attempt for email:", email); // Debug log
          const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email.toLowerCase()],
          );

          if (result.rows.length === 0) {
            // console.log('User not found'); // Debug log
            return done(null, false, { message: "Invalid email or password" });
          }

          const user = result.rows[0];
          const isValid = await bcrypt.compare(password, user.password);

          if (isValid) {
            // console.log('Login successful for:', email); // Debug log
            return done(null, user);
          } else {
            // console.log('Invalid password for:', email); // Debug log
            return done(null, false, { message: "Invalid email or password" });
          }
        } catch (err) {
          //  console.error('Passport error:', err);
          return done(err);
        }
      },
    ),
  );

  //What do I store in the session?
  passport.serializeUser((user, done) => {
    // console.log('Serializing user:', user.id); // Debug log
    done(null, user.id);
  });

  //Given what's in the session, who is logged in?
  passport.deserializeUser(async (id, done) => {
    try {
      // console.log('Deserializing user:', id); // Debug log
      const result = await pool.query("SELECT * FROM users WHERE id = $1", [
        id,
      ]);
      if (result.rows.length > 0) {
        done(null, result.rows[0]);
      } else {
        done(null, false);
      }
    } catch (err) {
      // console.error('Deserialize error:', err);
      done(err);
    }
  });
};
