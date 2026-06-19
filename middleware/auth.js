const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const token = req.cookies && req.cookies.token; // ✅ safely check karo
    
    if (!token) {
        return res.send("Please login first - /send-otp pe jao"); // redirect nahi, simple message
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.clearCookie("token");
        return res.send("Token invalid hai, dobara login karo");
    }
};