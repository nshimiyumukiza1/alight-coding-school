import mongoose from "mongoose";

const applicationSchema = mongoose.Schema(
  {
    age: Number,
    address: String,
    phoneNumber: String,
    nationality: String,
    codingCamp: String,
    certificate: String,
    cv: String,
    userId: String,
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
export default Application;
