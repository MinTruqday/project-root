module.exports = {
  secret: process.env.SESSION_SECRET || "your_super_secret",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
};