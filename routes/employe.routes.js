const router = require('express').Router();

const employeController = require('../controllers/employe.controller')


//user DB
router.post('/creer',employeController.signUp);
router.put('/:id/modifierEmploye',employeController.updateEmploye);
router.get('/:id/unemploye',employeController.EmployeInfo);
router.delete('/:id', employeController.deleteEmploye);
router.get('/',employeController.getAllUsers);

module.exports = router;