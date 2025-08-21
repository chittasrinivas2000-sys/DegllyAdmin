import { z } from "zod";

export const testimonialSchema = z.object({
  title: z.string().min(1, "Title is required"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  imageUrl: z.string().min(1, "Image is required"),
});

export type TestimonialFormValues = z.infer<typeof testimonialSchema>;
