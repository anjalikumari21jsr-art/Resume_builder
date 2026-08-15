const db = require("../config/db");

// ==========================================
// GET USER PROFILE
// ==========================================

const getProfile = (req, res) => {

  const userId = req.params.userId;

  const sql = `
    SELECT
      u.user_id,
      u.name,
      u.email,
      p.phone,
      p.address,
      p.bio,
      p.profile_image
    FROM users u
    LEFT JOIN user_profiles p
      ON u.user_id = p.user_id
    WHERE u.user_id = ?
  `;

  db.query(sql, [userId], (err, results) => {

    if (err) {
      console.error("Profile fetch error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch profile."
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.status(200).json({
      success: true,
      profile: results[0]
    });

  });
};


// ==========================================
// CREATE / UPDATE USER PROFILE
// ==========================================

const updateProfile = (req, res) => {

  const userId = req.params.userId;

  const {
    phone,
    address,
    bio,
    profile_image
  } = req.body;

  const checkSql = `
    SELECT * FROM user_profiles
    WHERE user_id = ?
  `;

  db.query(checkSql, [userId], (err, results) => {

    if (err) {
      console.error("Profile check error:", err);

      return res.status(500).json({
        success: false,
        message: "Database error."
      });
    }

    // ======================================
    // UPDATE EXISTING PROFILE
    // ======================================

    if (results.length > 0) {

      const updateSql = `
        UPDATE user_profiles
        SET
          phone = ?,
          address = ?,
          bio = ?,
          profile_image = ?
        WHERE user_id = ?
      `;

      db.query(
        updateSql,
        [
          phone,
          address,
          bio,
          profile_image,
          userId
        ],
        (err) => {

          if (err) {
            console.error("Profile update error:", err);

            return res.status(500).json({
              success: false,
              message: "Failed to update profile."
            });
          }

          res.status(200).json({
            success: true,
            message: "Profile updated successfully!"
          });

        }
      );

    }

    // ======================================
    // CREATE NEW PROFILE
    // ======================================

    else {

      const insertSql = `
        INSERT INTO user_profiles
        (user_id, phone, address, bio, profile_image)
        VALUES (?, ?, ?, ?, ?)
      `;

      db.query(
        insertSql,
        [
          userId,
          phone,
          address,
          bio,
          profile_image
        ],
        (err) => {

          if (err) {
            console.error("Profile creation error:", err);

            return res.status(500).json({
              success: false,
              message: "Failed to create profile."
            });
          }

          res.status(201).json({
            success: true,
            message: "Profile created successfully!"
          });

        }
      );

    }

  });

};


module.exports = {
  getProfile,
  updateProfile
};