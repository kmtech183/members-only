/**
 * Models Index File
 * Centralizes all model imports and provides easy access to database operations
 * Following the Repository Pattern for better separation of concerns
 */

const User = require("./User");
const Message = require("./Message");
const pool = require("../config/db");

// Database initialization helper
const initializeDatabase = async () => {
  try {
    // Check if tables exist, create if they don't
    const usersTableExists = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);

    if (!usersTableExists.rows[0].exists) {
      console.log(
        "⚠️ Users table missing. Please run database/schema.sql first!",
      );
      console.log("Run: psql -d members_only -f database/schema.sql");
      return false;
    }

    console.log("✅ Database tables verified");
    return true;
  } catch (err) {
    console.error("❌ Database initialization failed:", err.message);
    return false;
  }
};

// Export all models and utilities
module.exports = {
  User,
  Message,
  pool,
  initializeDatabase,

  // Transaction helper for operations that need multiple queries
  transaction: async (callback) => {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const result = await callback(client);
      await client.query("COMMIT");
      return result;
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  },
};
