const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  projectId: String,
  assignedTo: String,
  status: {
    type: String,
    default: "Pending"
  },
  deadline: Date
});

module.exports = mongoose.model("Task", taskSchema);