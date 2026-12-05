import { z } from "zod";

export const createBusSchema = z.object({
  name: z.string().trim().min(2),
  type: z.enum(["AC", "Non-AC"]),
  from: z.string().trim().min(2),
  to: z.string().trim().min(2),
  departure: z.string().min(1),
  arrival: z.string().min(1),
  price: z.number().positive(),
  imageUrl: z.string().url(),
  sits: z.number().int().min(1).max(100),
});
