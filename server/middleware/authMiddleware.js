exports.isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ msg: "Unauthorized" });
  }
  next();
};

exports.isStudent = (req, res, next) => {
  if (req.session.user.role !== "student") {
    return res.status(403).json({ msg: "Forbidden" });
  }
  next();
};

exports.isStaff = (req, res, next) => {
  if (req.session.user.role !== "staff") {
    return res.status(403).json({ msg: "Forbidden" });
  }
  next();
};

exports.isWarden = (req, res, next) => {
  if (req.session.user.role !== "warden") {
    return res.status(403).json({ msg: "Forbidden" });
  }
  next();
};