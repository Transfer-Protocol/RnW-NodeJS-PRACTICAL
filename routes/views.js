const router = require('express').Router();
const viewsCtl = require('../controllers/views');
const routeProtect = require('../middleware/routeProtect');


router.get('/', routeProtect.loginProtect, routeProtect.userRoleProtect('user', 'admin'), viewsCtl.home);

router.get('/login', viewsCtl.login);
router.get('/register', viewsCtl.register);

router.get('/viewallrecipes', routeProtect.loginProtect, routeProtect.userRoleProtect('user', 'admin'), viewsCtl.allrecipe);
router.get('/viewyourrecipes', routeProtect.loginProtect, routeProtect.userRoleProtect('user', 'admin'), viewsCtl.userrecipe);
router.get('/addrecipe', routeProtect.loginProtect, routeProtect.userRoleProtect('user', 'admin'), viewsCtl.addrecipe);


module.exports = router;