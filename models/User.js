const pool = require("../config/db");

class User {
  // Create a new user
  static async create({ firstName, lastName, email, password }) {
    const result = await pool.query(
      `INSERT INTO users (first_name, last_name, email, password, is_member, is_admin) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, first_name, last_name, email, is_member, is_admin, created_at`,
      [firstName, lastName, email.toLowerCase(), password, false, false],
    );
    return result.rows[0];
  }

  // Find user by email
  static async findByEmail(email) {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email.toLowerCase(),
    ]);
    return result.rows[0];
  }

  // Find user by ID
  static async findById(id) {
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, is_member, is_admin, created_at FROM users WHERE id = $1",
      [id],
    );
    return result.rows[0];
  }

  // Update membership status
  static async updateMembershipStatus(userId, isMember) {
    const result = await pool.query(
      "UPDATE users SET is_member = $1 WHERE id = $2 RETURNING *",
      [isMember, userId],
    );
    return result.rows[0];
  }

  // Update admin status
  static async updateAdminStatus(userId, isAdmin) {
    const result = await pool.query(
      "UPDATE users SET is_admin = $1 WHERE id = $2 RETURNING *",
      [isAdmin, userId],
    );
    return result.rows[0];
  }

  // Get all users (for admin purposes)
  static async findAll() {
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, is_member, is_admin, created_at FROM users ORDER BY created_at DESC",
    );
    return result.rows;
  }

  // Check if email exists
  static async emailExists(email) {
    const result = await pool.query("SELECT id FROM users WHERE email = $1", [
      email.toLowerCase(),
    ]);
    return result.rows.length > 0;
  }
}

module.exports = User;
