const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      // Supabase JWTs are signed with a secret
      const decoded = jwt.verify(token, process.env.SUPABASE_JWT_SECRET);

      // Attach user info to request
      req.user = decoded;
      next();
    } catch (err) {
      console.error('JWT Verification Error:', err.message);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
