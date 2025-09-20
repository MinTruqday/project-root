module.exports = {
  requireLogin: (req, res, next) => {
    if (!req.session.userId) {
      return res.redirect('/auth/login');
    }
    next();
  },
  setUser: (req, res, next) => {
    res.locals.currentUser = req.session.username || null;
    next();
  }
};