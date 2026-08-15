const bcrypt = require("bcryptjs");
const db = require("../config/db");

// ==========================================
// REGISTER USER
// ==========================================

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    // Check if email already exists
    const checkUser = "SELECT * FROM users WHERE email = ?";

    db.query(checkUser, [email], async (err, results) => {
      if (err) {
        console.error("Database error:", err);

        return res.status(500).json({
          success: false,
          message: "Database error."
        });
      }

      // Email already registered
      if (results.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Email is already registered."
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      const sql = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
      `;

      db.query(
        sql,
        [name, email, hashedPassword],
        (err, result) => {

          if (err) {
            console.error("Registration error:", err);

            return res.status(500).json({
              success: false,
              message: "Registration failed."
            });
          }

          return res.status(201).json({
            success: true,
            message: "Registration successful!",
            userId: result.insertId
          });

        }
      );
    });

  } catch (error) {

    console.error("Server error:", error);

    res.status(500).json({
      success: false,
      message: "Server error."
    });

  }
};


// ==========================================
// LOGIN USER
// ==========================================

const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter email and password."
      });
    }

    // Find user by email
    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

      if (err) {
        console.error("Database error:", err);

        return res.status(500).json({
          success: false,
          message: "Database error."
        });
      }

      // User does not exist
      if (results.length === 0) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      const user = results[0];

      // Compare entered password with stored bcrypt hash
      const passwordMatch = await bcrypt.compare(
        password,
        user.password
      );

      // Incorrect password
      if (!passwordMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      // Login successful
      return res.status(200).json({
        success: true,
        message: "Login successful!",

        user: {
          user_id: user.user_id,
          name: user.name,
          email: user.email
        }
      });

    });

  } catch (error) {

    console.error("Login server error:", error);

    res.status(500).json({
      success: false,
      message: "Server error."
    });

  }
};


// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
  registerUser,
  loginUser
};