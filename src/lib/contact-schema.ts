import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z.string().trim().min(3, "Please add a short subject").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(2000, "Message is too long (max 2000 characters)"),
  // Honeypot: real users never see or fill this. Bots often do.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
