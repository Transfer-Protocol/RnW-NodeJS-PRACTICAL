const router = require('express').Router();
const userCtl = require('../controllers/user');

router.post('/login', userCtl.login);
router.post('/register', userCtl.register);
router.get('/logout', userCtl.logout);

module.exports = router;