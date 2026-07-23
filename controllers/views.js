module.exports.home = async (_, res) => {
    res.render('home');
}

module.exports.login = async (_, res) => {
    res.render('login');
}

module.exports.register = async (_, res) => {
    res.render('register');
}


const recipeModel = require('../models/recipe');

module.exports.allrecipe = async (_, res) => {
    res.render('recipeList', {recipes: await recipeModel.find()})
}

module.exports.userrecipe = async (req, res) => {
    res.render('myRecipes', {recipes: await recipeModel.find({author: req.user.id})});
}

module.exports.addrecipe = async (req, res) => {
    res.render('recipeForm', {userid: req.user.id});
}