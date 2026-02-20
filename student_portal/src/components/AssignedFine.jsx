import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ht_number: String,
  fine_type_id: { type: mongoose.Schema.Types.ObjectId, ref: "FineType" },
  amount: Number
});

export default mongoose.model("AssignedFine", schema);
