const db = require("../config/db");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");

exports.login = (req, res) => {
  const { email, password, role } = req.body;

  let table =
    role === "STUDENT"
      ? "student"
      : role === "EMPLOYEE"
      ? "employee"
      : "warden";

  db.query(`SELECT * FROM ${table} WHERE email=?`, [email], (err, result) => {
    if (err || result.length === 0)
      return res.status(400).json({ msg: "User not found" });

    const user = result[0];

    if (password !== user.password)
      return res.status(400).json({ msg: "Wrong password" });

    const token = generateToken({
      id: user.prn || user.employee_id || user.warden_id,
      role,
    });

    res.json({ token, role });
  });
};