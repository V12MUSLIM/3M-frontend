import * as z from 'zod';

export const signUpSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  name: z.string().min(2, "Name must be at least 2 characters long").max(100, "Name must be less than 100 characters long")
});