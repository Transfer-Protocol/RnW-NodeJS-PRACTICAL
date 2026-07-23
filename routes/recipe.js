const router = require('express').Router();
const recipeCtl = require('../controllers/recipe');
const routeProtect = require('../middleware/routeProtect');

router.post('/addrecipe/:id', routeProtect.loginProtect, routeProtect.userRoleProtect('user', 'admin'), recipeCtl.addrecipe);

module.exports = router;