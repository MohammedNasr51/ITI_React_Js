import * as z from "zod";

const itemValidationSchema = z.object({
  name: z
    .string({
      required_error: "Name is required",
      invalid_type_error: "Name is required",
      message: "Name is required",
    })
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters long")
    .max(20, "Name must be at most 20 characters long"),
  price: z.number().min(1, "Price must be at least 1"),
  categoryId: z.coerce.number({
    required_error: "Category is required",
    invalid_type_error: "Category is required",
    message: "Category is required",
  }),
});

export { itemValidationSchema };
