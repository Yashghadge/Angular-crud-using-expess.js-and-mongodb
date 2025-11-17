const express = require("express");
const employeeController = require("../controllers/employee.controller");
const {body}= require("express-validator");

const router = express.Router();

router.get("/",employeeController.getAll);
router.get("/:id",employeeController.getById);
router.post(
  '/add',
  [
    body('name').notEmpty().withMessage('Name is required true'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('salary').isNumeric().withMessage('Salary must be a number'),
  ],
  employeeController.create
);
router.put("/:id",employeeController.update);
router.delete("/:id",employeeController.delete);
module.exports = router;
