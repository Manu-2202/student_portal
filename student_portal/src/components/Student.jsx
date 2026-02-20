import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  ht_number: String,
  name: String,
  year: String,
  branch: String,
  batch: String,
  program: String,
  cgpa: Number,
  backlogs_count: Number,
  bus_allocated_fee: Number
});

export default mongoose.model("Student", studentSchema);
