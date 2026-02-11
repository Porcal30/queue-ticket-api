import { Router, Request, Response } from "express";
import { ticketSchema } from "../schemas/ticket.schema";

const router = Router();

// Ticket type (server-side)
type Ticket = {
  id: number;
  itemName: string;
  category: string;
  quantity: number;
  condition: "new" | "used" | "damaged";
};

// In-memory data
let tickets: Ticket[] = [
  { id: 1, itemName: "Keyboard", category: "Electronics", quantity: 5, condition: "new" },
  { id: 2, itemName: "Chair", category: "Furniture", quantity: 2, condition: "used" }
];

let nextId = 3;

// GET all tickets
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: tickets
  });
});

// POST ticket
router.post("/", (req: Request, res: Response) => {
  if ("id" in req.body) {
    return res.status(400).json({
      success: false,
      error: "ID must not be sent. The server generates the ID."
    });
  }

  const result = ticketSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      error: result.error.flatten().fieldErrors
    });
  }

  const newTicket: Ticket = {
    id: nextId++,
    ...result.data
  };

  tickets.push(newTicket);

  res.status(201).json({
    success: true,
    data: newTicket
  });
});


// Put/Update ticket
router.put("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) {
    return res.status(404).json({
      success: false,
      error: "Ticket not found"
    });
  }

  const result = ticketSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      error: result.error.flatten().fieldErrors
    });
  }

  Object.assign(ticket, result.data);

  res.status(200).json({
    success: true,
    data: ticket
  });
});

// Delete ticket
router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = tickets.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: "Ticket not found"
    });
  }

  tickets.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Ticket removed successfully"
  });
});

export default router;
