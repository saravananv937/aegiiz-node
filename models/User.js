const pool = require('../config/database');

class User {
  // Find user by email
  static async findByEmail(email) {
    const query = 'SELECT * FROM "Users" WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }

  // Find user by ID
  static async findById(id) {
    const query = 'SELECT * FROM "Users" WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Get all users (Admin only)
  static async findAll() {
    const query = 'SELECT id, name, profileimage_url, email, phone, role, created_at, updated_at FROM "Users" ORDER BY id';
    const result = await pool.query(query);
    return result.rows;
  }

  // Create new user
  static async create(userData) {
    const { name, email, phone, password, role = 'user', profileimage_url = null } = userData;
    const query = `
      INSERT INTO "Users" (name, email, phone, password, role, profileimage_url) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING id, name, email, phone, role, profileimage_url, created_at
    `;
    const result = await pool.query(query, [name, email, phone, password, role, profileimage_url]);
    return result.rows[0];
  }

  // Update user
  static async update(id, userData) {
    const { name, email, phone, profileimage_url } = userData;
    const query = `
      UPDATE "Users" 
      SET name = $1, email = $2, phone = $3, profileimage_url = $4, updated_at = CURRENT_TIMESTAMP
      WHERE id = $5 
      RETURNING id, name, email, phone, role, profileimage_url, updated_at
    `;
    const result = await pool.query(query, [name, email, phone, profileimage_url, id]);
    return result.rows[0];
  }

  // Update password
  static async updatePassword(id, hashedPassword) {
    const query = `
      UPDATE "Users" 
      SET password = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2 
      RETURNING id
    `;
    const result = await pool.query(query, [hashedPassword, id]);
    return result.rows[0];
  }

  // Delete user
  static async delete(id) {
    const query = 'DELETE FROM "Users" WHERE id = $1 RETURNING id';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // Get active device count
  static async getActiveDeviceCount(id) {
    const query = 'SELECT active_token FROM "Users" WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (!result.rows[0]?.active_token) return 0;
    
    try {
      const tokens = JSON.parse(result.rows[0].active_token);
      if (Array.isArray(tokens)) {
        return tokens.length;
      }
      return 1;
    } catch {
      return 1;
    }
  }

  // Update active token (supports multiple devices)
  static async updateToken(id, token) {
    const query = 'SELECT active_token FROM "Users" WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    let tokens = [];
    if (result.rows[0]?.active_token) {
      try {
        tokens = JSON.parse(result.rows[0].active_token);
        if (!Array.isArray(tokens)) tokens = [result.rows[0].active_token];
      } catch {
        tokens = [result.rows[0].active_token];
      }
    }
    
    // Add new token
    tokens.push(token);
    
    const updateQuery = 'UPDATE "Users" SET active_token = $1 WHERE id = $2';
    await pool.query(updateQuery, [JSON.stringify(tokens), id]);
  }

  // Clear active token
  static async clearToken(id, token = null) {
    if (token) {
      // Remove specific token
      const query = 'SELECT active_token FROM "Users" WHERE id = $1';
      const result = await pool.query(query, [id]);
      
      if (result.rows[0]?.active_token) {
        try {
          let tokens = JSON.parse(result.rows[0].active_token);
          if (!Array.isArray(tokens)) tokens = [result.rows[0].active_token];
          tokens = tokens.filter(t => t !== token);
          
          const updateQuery = 'UPDATE "Users" SET active_token = $1 WHERE id = $2';
          await pool.query(updateQuery, [tokens.length > 0 ? JSON.stringify(tokens) : null, id]);
        } catch {
          const updateQuery = 'UPDATE "Users" SET active_token = NULL WHERE id = $1';
          await pool.query(updateQuery, [id]);
        }
      }
    } else {
      // Clear all tokens
      const query = 'UPDATE "Users" SET active_token = NULL WHERE id = $1';
      await pool.query(query, [id]);
    }
  }

  // Verify active token
  static async verifyActiveToken(id, token) {
    const query = 'SELECT active_token FROM "Users" WHERE id = $1';
    const result = await pool.query(query, [id]);
    
    if (!result.rows[0]?.active_token) return false;
    
    try {
      const tokens = JSON.parse(result.rows[0].active_token);
      if (Array.isArray(tokens)) {
        return tokens.includes(token);
      }
      return result.rows[0].active_token === token;
    } catch {
      return result.rows[0].active_token === token;
    }
  }
}

module.exports = User;
