const express = require("express");

const router = express.Router();
const courseController = require("../controllers/courseController");

router.get("/", courseController.home);

router.get("/getdata", courseController.getCourses);

router.get("/insertdata", courseController.insertPage);

router.post("/createdata", courseController.createCourse);

router.get("/edit/:courseid", courseController.editPage);

router.post("/update/:courseid", courseController.updateCourse);

router.get("/delete/:id", courseController.deleteCourse);

router.get("/searchcourse", courseController.searchCourse);

module.exports = router;
