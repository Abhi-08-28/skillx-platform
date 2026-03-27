import { dbConnect } from "@/app/lib/mongodb";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const {
    query: { id },
    headers
  } = req;

  const token = headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };

    if (decoded.userId !== id) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    await dbConnect();

    const user = await User.findById(id).select("-password -refreshToken");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err: unknown) {
  console.error(err);

  if (err instanceof Error && err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Token expired" });
  }

  return res.status(401).json({ message: "Invalid token" });
}
}
