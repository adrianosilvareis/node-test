import z = require("zod");

export interface User {
  id: string;
  name: string;
  description: string;
  price: number;
  createdAt: Date;
}

export const userScheme = z.object({
  id: z.string().optional(),
  name: z.string().default(""),
  description: z.string(),
  price: z.number(),
  createdAt: z.date()
});
