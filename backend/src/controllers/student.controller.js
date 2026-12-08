const Student = require("../models/student.model");

//  Create Student
const createStudent = async (req, res, next) => {
  try {
    const { name, email, age, course, city } = req.body;

    const student = await Student.create({
      name,
      email,
      age,
      course,
      city,
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    if (error.code === 11000) {
      error.statusCode = 409;
      error.message = "Email already exists";
    }

    next(error);
  }
};

//  Get All Students
const getStudent = async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

//  Get Single Student
const getStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student fetched successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

//  Update Student
const updateStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updateData = req.body;

    const student = await Student.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    if (error.code === 11000) {
      error.statusCode = 409;
      error.message = "Email already exists";
    }

    next(error);
  }
};

// Delete Student
const deleteStudent = async (req, res, next) => {
  try {
    const id = req.params.id;

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStudent,
  getStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
};
