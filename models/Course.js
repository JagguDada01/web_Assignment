const mongoose = require("mongoose");
// schema
const courseSchema = new mongoose.Schema({
  courseName: String,
  instructorName: String,
  duration: Number,
  fee: Number,
  mode: String
});
// model export
module.exports = mongoose.model("course", courseSchema);
