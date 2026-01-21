import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.number().optional(),
});

export const env = envSchema.parse(process.env);
