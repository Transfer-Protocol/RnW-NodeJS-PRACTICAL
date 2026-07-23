const recipeModel = require('../models/recipe');

module.exports.addrecipe = async (req, res) => {
    req.body.ingredients = req.body.ingredients.split('\n');
    req.body.author = req.params.id;
    await recipeModel.create(req.body);
    res.redirect('/');
}