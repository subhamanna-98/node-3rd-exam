const express=require('express')
const authController = require('../controller/auth.controller')
const AuthCheck = require('../middlewire/auth')



const router=express.Router()



router.post('/register', authController.register)

router.post('/login', authController.login)

router.get('/dashborad',AuthCheck,authController.dashboard)

router.post('/logout',authController.logout)

module.exports=router