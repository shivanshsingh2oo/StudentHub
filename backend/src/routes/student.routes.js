const express = require("express");
const {
  createStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  getStudentById,
} = require("../controllers/student.controller");

const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudent);
router.patch("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.get("/:id",getStudentById);
module.exports = router;
