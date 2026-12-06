import { z } from "zod";
const optionalNumber = (max: number) =>
  z.preprocess(
    (value) =>
      value === "" || value === undefined ? undefined : Number(value),
    z
      .number({ error: "numberError" })
      .int({ error: "numberError" })
      .min(1, { error: "numberError" })
      .max(max, { error: "numberError" })
      .optional(),
  );
export const leadSchema = z.object({
  locale: z.enum(["nl", "en"]),
  name: z
    .string()
    .trim()
    .min(2, { error: "required" })
    .max(100, { error: "tooLong" }),
  email: z.email({ error: "emailError" }).max(254, { error: "tooLong" }),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d() .-]{7,20}$/, { error: "phoneError" })
    .refine((v) => v.replace(/\D/g, "").length >= 7, { error: "phoneError" }),
  city: z
    .string()
    .trim()
    .min(2, { error: "required" })
    .max(100, { error: "tooLong" }),
  type: z.enum(["apartment", "house", "building", "portfolio"], {
    error: "required",
  }),
  rental: z.enum(["rented", "partial", "vacant"], { error: "required" }),
  message: z.string().trim().max(3000, { error: "tooLong" }).optional(),
  size: optionalNumber(10000000),
  units: optionalNumber(100000),
  preferred: z.enum(["", "email", "phone"], { error: "required" }).optional(),
  consent: z.literal(true, { error: "consentError" }),
  website: z.string().max(0, { error: "required" }),
});
export type LeadInput = z.input<typeof leadSchema>;
export function fieldErrors(error: z.ZodError) {
  return Object.fromEntries(
    error.issues.map((issue) => [String(issue.path[0]), issue.message]),
  );
}
