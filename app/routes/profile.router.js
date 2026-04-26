
const express = require('express');
const profileController = require('../controller/profile.controller');

const ProfileImage = require('../utlis/profile.uploads')

const router = express.Router();





router.get('/auth',profileController.getProfile)
router.put('/profile/:id', profileController.update);
router.put('/product/image/:id',ProfileImage.single('profileimage'), profileController.updateProfileImage);

module.exports = router;