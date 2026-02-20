import mongoose from "mongoose";

const schema = new mongoose.Schema({
  type_name: String,
});

export default mongoose.model("FineType", schema);
