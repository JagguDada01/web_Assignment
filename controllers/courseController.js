const course = require("../models/Course");

const courseController = {
  home: (req, res) => {
    res.render("home");
  },

  getCourses: async (req, res) => {
    const allcourses = await course.find().sort({ createdAt: -1 });
    res.render("courses", { allcourses, query: "" });
  },

  insertPage: (req, res) => {
    res.render("form");
  },

  createCourse: async (req, res) => {
    await course.create(req.body);
    res.redirect("/getdata");
  },

  editPage: async (req, res) => {
    const data = await course.findById(req.params.courseid);
    res.render("edit", { data });
  },

  updateCourse: async (req, res) => {
    await course.findByIdAndUpdate(req.params.courseid, req.body, {
      new: true
    });
    res.redirect("/getdata");
  },

  deleteCourse: async (req, res) => {
    await course.findByIdAndDelete(req.params.id);
    res.redirect("/getdata");
  },

  searchCourse: async (req, res) => {
    const query = (req.query.query || "").trim();

    if (!query) {
      const allcourses = await course.find().sort({ createdAt: -1 });
      return res.render("courses", { allcourses, query: "" });
    }

    const allcourses = await course.find({
      $or: [
        { courseName: { $regex: query, $options: "i" } },
        { instructorName: { $regex: query, $options: "i" } },
        { mode: { $regex: query, $options: "i" } }
      ]
    }).sort({ createdAt: -1 });

    res.render("courses", { allcourses, query });
  }
};

module.exports = courseController;