function isAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== "admin") {
    return res.send("Access denied. Admins only.");
  }
  next();
}

module.exports = isAdmin;