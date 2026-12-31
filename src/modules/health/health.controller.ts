import type { Request, Response } from "express";
import { sendSuccess } from "../../lib/response";

export function getHealth(_req: Request, res: Response): void {
  sendSuccess(res, {
    status: "ok",
    service: "online_education_system_be",
    timestamp: new Date().toISOString(),
  });
}
