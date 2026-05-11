const db = require("../config/db");

exports.getRequests = (req, res) => {
  db.query(
    "SELECT * FROM night_out_request WHERE status='PENDING'",
    (err, result) => res.json(result)
  );
};

exports.updateRequest = (req, res) => {
  const { id, status, remark } = req.body;

  db.query(
    `UPDATE night_out_request 
     SET status=?, employee_id=?, employee_remark=?, employee_action_time=NOW()
     WHERE request_id=?`,
    [status, req.user.id, remark, id],
    () => res.json({ msg: "Updated" })
  );
};