const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');


router.get('/', studentController.getAllStudents);
router.get('/student/:id', studentController.getStudentById);
router.post('/student/', studentController.addStudent);
router.put('/student/:id',studentController.updateStudent);
router.delete('/student/:id', studentController.deleteStudent);

module.exports = router;