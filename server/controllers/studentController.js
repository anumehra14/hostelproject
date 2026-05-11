const db = require("../config/db");

exports.applyNightOut = (req, res) => {
  const data = req.body;

  const sql = `
    INSERT INTO night_out_request 
    (student_prn, out_datetime, in_datetime, reason,
     contact_person_name, contact_person_phone, contact_person_address)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      req.user.id,
      data.out_datetime,
      data.in_datetime,
      data.reason,
      data.contact_name,
      data.contact_phone,
      data.contact_address,
    ],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Request submitted" });
    }
  );
};

exports.getStatus = (req, res) => {
  db.query(
    "SELECT * FROM night_out_request WHERE student_prn=?",
    [req.user.id],
    (err, result) => {
      res.json(result);
    }
  );
};