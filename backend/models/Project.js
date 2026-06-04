const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  name: String,
  tasks: { type: Array, default: [] }
});

module.exports = mongoose.model("Project", projectSchema);