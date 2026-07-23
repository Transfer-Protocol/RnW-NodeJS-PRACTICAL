const jwt = require('jsonwebtoken');

module.exports.loginProtect = (req, res, next) => {
    const token = req.cookies.login;
    if (!token)
        return res.redirect('/login');
    try {
        const data = jwt.verify(token, process.env.JSON_SECRET);
        req.user = data;
        next();
    } catch {
        res.redirect('/login');
    }
}

module.exports.userRoleProtect = (...roles) => {
    return (req, res, next) => {
        if (roles.includes(req.user.role))
            return next();
        res.redirect('/login');
    }
}