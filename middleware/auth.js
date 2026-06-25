const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const token = req.cookies && req.cookies.token;
    
    if (!token) {
        // Login page pe bhejo with message
        return res.redirect("/signup?message=login-required");
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.clearCookie("token");
        return res.redirect("/signup?message=session-expired");
    }
};