const pool = require("../config/db");

class Message {
  // Create a new message
  static async create({ title, text, userId }) {
    const result = await pool.query(
      `INSERT INTO messages (title, text, user_id) 
       VALUES ($1, $2, $3) 
       RETURNING id, title, text, user_id, created_at`,
      [title, text, userId],
    );
    return result.rows[0];
  }

  // Get all messages with author info
  static async findAllWithAuthors() {
    const result = await pool.query(
      `SELECT m.*, u.first_name, u.last_name, u.is_member 
       FROM messages m
       JOIN users u ON m.user_id = u.id
       ORDER BY m.created_at DESC`,
    );
    return result.rows;
  }

  // Get message by ID
  static async findById(id) {
    const result = await pool.query(
      `SELECT m.*, u.first_name, u.last_name, u.is_member, u.is_admin
       FROM messages m
       JOIN users u ON m.user_id = u.id
       WHERE m.id = $1`,
      [id],
    );
    return result.rows[0];
  }

  // Get messages by user ID
  static async findByUserId(userId) {
    const result = await pool.query(
      `SELECT * FROM messages 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  // Delete message by ID
  static async deleteById(id) {
    const result = await pool.query(
      "DELETE FROM messages WHERE id = $1 RETURNING id",
      [id],
    );
    return result.rows[0];
  }

  // Get message count for a user
  static async countByUserId(userId) {
    const result = await pool.query(
      "SELECT COUNT(*) as count FROM messages WHERE user_id = $1",
      [userId],
    );
    return parseInt(result.rows[0].count);
  }

  // Delete all messages by a user (when user is deleted)
  static async deleteByUserId(userId) {
    const result = await pool.query(
      "DELETE FROM messages WHERE user_id = $1 RETURNING id",
      [userId],
    );
    return result.rows;
  }
}

module.exports = Message;
