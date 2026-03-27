import { dbConnect } from "@/app/lib/mongodb";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method Not Allowed" });

  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: "Refresh token required" });

  await dbConnect();

  try {
    // Find user by refresh token
    const user = await User.findOne({ refreshToken });
    if (!user) return res.status(403).json({ message: "Invalid refresh token" });

    // Verify refresh token validity
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!);

    // Generate new access token
    const newAccessToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    console.error("Refresh token error:", err);
    // Optionally you can clear refreshToken in DB here if token is invalid/expired

    res.status(403).json({ message: "Invalid or expired refresh token" });
  }
}
