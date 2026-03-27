import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  username: string;
  email: string;
  phone?: string;
  password: string;
  bio: string;
  skills: string[];
  skillsWantToLearn: string[];
  refreshTokens: string[];
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  bio: { type: String, required: true },
  skills: [{ type: String }],
  skillsWantToLearn: [{ type: String }],
  refreshTokens: [{ type: String }]
}, { timestamps: true });

export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);
