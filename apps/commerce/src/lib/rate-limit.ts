import type { Request, Response, NextFunction } from "express";

type Entry = {
  count: number;
  windowStart: number;
};

const buckets = new Map<string, Entry>();

export const rateLimit = ({
  windowMs,
  max,
  prefix
}: {
  windowMs: number;
  max: number;
  prefix: string;
}) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const key = `${prefix}:${req.ip}`;
    const now = Date.now();
    const current = buckets.get(key);

    if (!current || now - current.windowStart > windowMs) {
      buckets.set(key, { count: 1, windowStart: now });
      next();
      return;
    }

    if (current.count >= max) {
      res.status(429).json({ message: "Too many requests" });
      return;
    }

    current.count += 1;
    buckets.set(key, current);
    next();
  };
};
