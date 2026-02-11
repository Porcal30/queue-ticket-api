import { z } from "zod";

export const ticketSchema = z
  .object({
    itemName: z.string().trim().min(2, "Item name must be at least 2 characters"),
    category: z.string().trim().min(2, "Category must be at least 2 characters"),
    quantity: z.number().int().min(1, "Quantity must be at least 1"),
    condition: z.enum(["new", "used", "damaged"])
  })
  .strict(); // 🚨 Rejects extra fields like "id"

export type TicketInput = z.infer<typeof ticketSchema>;
