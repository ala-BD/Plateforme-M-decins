const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfilePhoto } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);
router.post('/upload-photo', auth, upload.single('photo'), updateProfilePhoto);

module.exports = router;

