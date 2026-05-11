exports.wardenApprove = (req, res) => {
  const { id, status, remark } = req.body;

  db.query(
    "UPDATE night_outs SET warden_status=?, warden_remark=? WHERE id=?",
    [status, remark, id],
    (err) => {
      if (err) throw err;
      res.json({ msg: "Warden decision saved" });
    }
  );
};