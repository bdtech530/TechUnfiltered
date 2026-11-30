import { z } from "zod";

export const registrationSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a valid phone / WhatsApp number")
    .max(30),
  age_range: z.string().min(1, "Choose your age range").max(80),
  city: z.string().trim().min(2, "Enter your city").max(80),
  institution: z.string().trim().max(120),
  status: z.string().min(1, "Choose what best describes you").max(100),
  interests: z
    .array(z.string().max(80))
    .min(1, "Pick at least one interest")
    .max(8),
  experience_level: z.string().min(1, "Choose your experience level").max(80),
  expectations: z.string().trim().min(5, "Tell us a bit more").max(1000),
  hoped_outcome: z.string().max(100),
  attendance: z.string().min(1, "Let us know if you can attend").max(100),
  preferred_times: z.array(z.string().max(80)).max(4),
  heard_from: z.string().max(80),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree to continue" }),
  }),
  image_consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree to image use to continue" }),
  }),
});
