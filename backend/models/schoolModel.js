const db = require("../config/db");

const School = {
  create: (data, callback) => {
    const sql =
      "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(
      sql,
      [
        data.name,
        data.address,
        data.city,
        data.state,
        data.contact,
        data.email_id,
        data.image,
      ],
      callback
    );
  },

  getAll: (callback) => {
    const sql = "SELECT * FROM schools";
    db.query(sql, callback);
  },
};

module.exports = School;
