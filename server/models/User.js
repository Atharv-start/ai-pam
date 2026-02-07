import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  google: {
    accessToken: String,
    refreshToken: String,
    expiryDate: Number,
  },
});

export default mongoose.model("User", userSchema);
