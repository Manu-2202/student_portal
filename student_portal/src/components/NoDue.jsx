import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ht_number: String,
  total_due: Number
});

export default mongoose.model("NoDue", schema);
