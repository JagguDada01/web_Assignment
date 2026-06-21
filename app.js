const express = require("express");
const app = express();
const port=4009;

const connectDB = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");
const logger = require("./middleware/logger");

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(logger);
app.use("/",courseRoutes);


app.listen(port,()=>{
  console.log("Server is running...");
});
