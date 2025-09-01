import type { RequestHandler } from "express";
import { storage } from "./storage";
import { nanoid } from "nanoid";

// Simple admin password (in production, this should be an environment variable)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "legeier1239";

export const adminAuth: RequestHandler = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: "No authorization token provided" });
  }

  try {
    const session = await storage.getAdminSession(token);
    if (!session) {
      return res.status(401).json({ message: "Invalid or expired session" });
    }
    
    // Clean up expired sessions
    await storage.cleanExpiredAdminSessions();
    
    next();
  } catch (error) {
    console.error("Admin auth error:", error);
    res.status(401).json({ message: "Authentication failed" });
  }
};

export const loginAdmin = async (password: string): Promise<string | null> => {
  if (password !== ADMIN_PASSWORD) {
    return null;
  }
  
  const sessionToken = nanoid(64);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  
  await storage.createAdminSession(sessionToken, expiresAt);
  return sessionToken;
};

export const logoutAdmin = async (token: string): Promise<boolean> => {
  return await storage.deleteAdminSession(token);
};