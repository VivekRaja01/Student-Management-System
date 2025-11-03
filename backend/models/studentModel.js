import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true },
  status: { type: String, default: "enrolled" },
});

export default mongoose.model("Student", studentSchema);
