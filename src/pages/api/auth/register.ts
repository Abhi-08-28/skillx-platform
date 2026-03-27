import { dbConnect } from "@/app/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { NextApiRequest, NextApiResponse } from "next";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
interface RegisterRequestBody {
  name: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  bio?: string;
  skills?: string[];
  skillsWantToLearn?: string[];
}

interface RegisterResponseData {
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  accessToken?: string;
  refreshToken?: string;
}

export default async function handler(
  req: NextApiRequest & { body: RegisterRequestBody },
  res: NextApiResponse<RegisterResponseData>
) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method Not Allowed" });

  const { name, username, email, phone, password, bio, skills, skillsWantToLearn } = req.body;

  await dbConnect();

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name, username, email, phone, password: hashedPassword, bio, skills, skillsWantToLearn
  });

  const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ userId: user._id }, process.env.JWT_REFRESH_SECRET!, { expiresIn: "7d" });

  user.refreshToken = refreshToken;
  await user.save();

  res.status(201).json({
    message: "User registered successfully",
    user: { id: user._id, name: user.name, email: user.email },
    accessToken,
    refreshToken
  });
}
