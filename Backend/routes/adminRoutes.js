const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

// router.post("/register", async (req, res) => {
//   try {
//     const admin = await Admin.create(req.body);

//     res.status(201).json({
//       success: true,
//       message: "Admin registered successfully",
//       admin
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(400).json({
//       success: false,
//       message: err.message
//     });
//   }
// });

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid email" });
    }

    if (password !== admin.adminId) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }

    res.status(200).json({ success: true, admin });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;