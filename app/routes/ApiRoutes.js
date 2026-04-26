

const express = require('express')
const StudentController = require('../controller/Student.Controller')
const StudentImage = require('../utlis/fileUploads')

const router = express.Router()

router.post('/create',StudentImage.single('image'),StudentController.createStudent)
router.get('/allStudent',StudentController.getStudent)
router.get('/student/edit/:id',StudentController.getStudentById)
router.put('/student/update/:id',StudentImage.single('image'),StudentController.updateStudentById)

router.delete('/student/softdelet/:id',StudentController.deleteProduct)
router.patch('/student/restore/:id',StudentController.restoreProduct)
router.delete('/student/delete/:id',StudentController.deleteStudentBy)

module.exports = router