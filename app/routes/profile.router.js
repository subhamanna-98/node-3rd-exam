
const express = require('express');
const profileController = require('../controller/profile.controller');

const UserImage = require('../utlis/fileUploads');
const router = express.Router();





router.get('/auth',profileController.getProfile)
router.put('/profile/:id', profileController.update);
router.put('/product/image/:id', UserImage.single('profileImage'), profileController.updateProfileImage);

module.exports = router;