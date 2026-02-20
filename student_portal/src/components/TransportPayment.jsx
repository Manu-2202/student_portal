import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ht_number: String,
  paid_amount: Number,
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model("TransportPayment", schema);
