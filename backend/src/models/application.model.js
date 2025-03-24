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
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    user: {
      type: {
        _id: mongoose.Schema.Types.ObjectId,
        firstName: String,
        lastName: String,
        email: String,
        role: String,
        createdAt: Date,
        updatedAt: Date,
      },
      required: true,
    }
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
export default Application;
