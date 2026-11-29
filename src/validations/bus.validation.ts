
import { z } from "zod";

export const createBusSchema = z.object({
  name: z.string().trim().min(2, "Bus name is required"),

  type: z.enum(["AC", "Non-AC"]),

  from: z.string().trim().min(2, "Starting location is required"),

  to: z.string().trim().min(2, "Destination is required"),

  departure: z.string().min(1, "Departure time is required"),

  arrival: z.string().min(1, "Arrival time is required"),

  price: z.number().positive("Price must be greater than zero"),

  imageUrl: z.string().url("Invalid image URL"),

  sits: z.number()
    .int("Seats must be an integer")
    .min(1, "At least one seat is required")
    .max(100, "Maximum 100 seats allowed"),
});
