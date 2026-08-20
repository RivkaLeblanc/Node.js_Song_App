const jwt = require('jsonwebtoken');
const protect = (req,res,next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect('/login');
    }
    try {
        const verified = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = verified;
        next();
    } catch (error) {
        res.clearCookie('token');
        return res.redirect('/login');
    }
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    }
    else {
        res.status(403).render('error', { statusCode: 403, message: 'Access denied.' });
    }
};

module.exports = { protect, isAdmin };