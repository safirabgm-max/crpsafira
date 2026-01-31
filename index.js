const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String
});

const Student = mongoose.model("Student", studentSchema);

// CREATE
app.post("/add", async (req, res) => {
  try {
    await Student.create(req.body);
    res.send("Student Saved");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// READ
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// UPDATE
app.put("/update/:id", async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.send("Student Updated");
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Student Deleted");
});
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});


app.listen(3000, () => {
  console.log("Server Started");
});
