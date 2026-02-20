import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ht_number: String,
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model("LateEntry", schema);
