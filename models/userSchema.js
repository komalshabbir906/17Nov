import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { 
    type: String, 
    required: true,
    minlength: [8, "Password must be at least 8 characters long"], 
    // maxlength: [12, "Password should not exceed 12 characters"]
  },
  otp: { type: Number },
  role: { 
    type: String,
    enum: ["Admin", "User"],
    default: "User"
  }
});

const User = mongoose.model("User", userSchema);
export default User;
