import type { Request, Response } from "express";
import { checkDatabase } from "../config/database.js"

export const check = (_req: Request, res: Response): void => {
  res.json({
    data: {
      status: "ok",
      uptime: Math.round(process.uptime()),
    },
  });
};

export const checkDb = async (_req: Request, res: Response): Promise<void> => {
  try {
    await checkDatabase();
    
    res.json({
      data: {
        database: "ok"
      }
    })
  } catch {
    res.json(503).json({ error: "Database Not Connect" })
  }
}
console.log("debug")