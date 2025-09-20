const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.showRegister = (req, res) => {
  res.render('register');
};

exports.register = async (req, res) => {
  const { username, password, email, phone } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ username, password: hashed, email, phone });
  res.redirect('/auth/login');
};

exports.showLogin = (req, res) => {
  res.render('login');
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.render('login', { error: 'Invalid credentials' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.render('login', { error: 'Invalid credentials' });
  req.session.userId = user._id;
  req.session.username = user.username;
  res.redirect('/');
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/auth/login');
  });
};

exports.showForgot = (req, res) => {
  res.render('forgot');
};

exports.forgot = async (req, res) => {
  res.render('login', { message: 'If the account exists, an email has been sent.' });
};