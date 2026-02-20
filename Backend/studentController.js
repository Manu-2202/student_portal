import { db } from "./db.js";

export const validateStudent = async (req, res) => {
  try {
    const { ht_number } = req.body;

    if (!ht_number)
      return res.json({ success: false, message: "Hall Ticket required" });

    const students = db.collection("students");
    const nodue = db.collection("nodue");
    const college_pay = db.collection("college_fee_payments");
    const transport_pay = db.collection("transport_payments");
    const assigned_fines = db.collection("assigned_fines");
    const late_entries = db.collection("late_entries");

    // Find student
    const student = await students.findOne({ ht_number });

    if (!student)
      return res.json({ success: false, message: "Student not found" });

    // No-due info
    const nd = await nodue.findOne({ ht_number });
    const college_due = nd ? nd.total_due : 0;

    // College paid
    const collegePaid = await college_pay.aggregate([
      { $match: { ht_number } },
      { $group: { _id: null, total: { $sum: "$paid_amount" } } }
    ]).toArray();
    const college_paid = collegePaid[0]?.total || 0;

    // Transport paid
    const transportPaid = await transport_pay.aggregate([
      { $match: { ht_number } },
      { $group: { _id: null, total: { $sum: "$paid_amount" } } }
    ]).toArray();
    const transport_paid = transportPaid[0]?.total || 0;

    const transport_due = student.bus_allocated_fee - transport_paid;

    // Assigned fines
    const finesList = await assigned_fines.find({ ht_number }).toArray();
    let misc_due = finesList.reduce((sum, f) => sum + f.amount, 0);

    // Late entry fines
    const late_count = await late_entries.countDocuments({ ht_number });
    misc_due += late_count * 50;

    return res.json({
      success: true,
      ...student,
      college_due,
      college_paid,
      transport_due,
      transport_paid,
      misc_due
    });

  } catch (error) {
    res.json({ success: false, message: "Server Error: " + error.message });
  }
};
