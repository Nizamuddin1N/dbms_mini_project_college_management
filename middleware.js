const express = require('express');
const router = express.Router();
const collegeController = require('../controllers/collegeController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/students', authMiddleware.verifyToken, collegeController.getStudents);
router.post('/students', authMiddleware.verifyToken, collegeController.createStudent);