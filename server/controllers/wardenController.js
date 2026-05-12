const db = require("../config/db");

exports.getApprovedRequests = (req, res) => {
  db.query(
    "SELECT * FROM night_out_request WHERE status='EMPLOYEE_APPROVED'",
    (err, result) => res.json(result)
  );
};

exports.updateRequest = (req, res) => {
  const { id, status, remark } = req.body;

  db.query(
    `UPDATE night_out_request 
     SET status=?, warden_id=?, warden_remark=?, warden_action_time=NOW()
     WHERE request_id=?`,
    [status, req.user.id, remark, id],
    () => res.json({ msg: "Final decision updated" })
  );
};