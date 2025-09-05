const School = require("../models/schoolModel");

// Add a school
exports.addSchool = (req, res) => {
  const { name, address, city, state, contact, email_id } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!name || !email_id) {
    return res.status(400).json({ error: "Name and Email are required" });
  }

  const newSchool = { name, address, city, state, contact, email_id, image };

  School.create(newSchool, (err, result) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "✅ School added successfully!" });
  });
};

// Get all schools
exports.getSchools = (req, res) => {
  School.getAll((err, results) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
};
