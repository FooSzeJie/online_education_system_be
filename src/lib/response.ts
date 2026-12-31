import type { Response } from "express";

export function sendSuccess<T>(
  res: Response,
  data: T,
  statusCode = 200,
  meta?: Record<string, unknown>
): Response {
  const payload = meta ? { data, meta } : { data };
  return res.status(statusCode).json(payload);
}
