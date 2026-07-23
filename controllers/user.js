const userModel = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports.register = async (req, res) => {
    const user = await userModel.findOne({username: req.body.username});
    if (user)
        return res.render('info', {info: 'Username already exists'});
    req.body.password = await bcrypt.hash(req.body.password, 10);
    await userModel.create(req.body);
    res.redirect('/');
}

module.exports.login = async (req, res) => {
    const user = await userModel.findOne({username: req.body.username});
    if (!user)
        return res.render('info', {info: 'Username does not exists'});
    if (!await bcrypt.compare(req.body.password, user.password))
        return res.render('info', {info: 'Password is incorrect'});

    const signed = jwt.sign({username: req.body.username, role: user.role, id: user._id}, process.env.JSON_SECRET);
    res.cookie('login', signed, {maxAge: 1000 * 60 * 60 * 24});
    res.redirect('/');
}

module.exports.logout = async (_, res) => {
    res.clearCookie('login');
    res.redirect('/login');
}