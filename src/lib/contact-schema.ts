import { z } from "zod";
import { TEAM_SIZES } from "@/content/contact";

const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`);

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep this under 100 characters."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(40, "Please keep this under 40 characters.")
    .refine((v) => v === "" || /^[+()\d\s.-]{6,}$/.test(v), "Please enter a phone number, with digits only."),
  business: optionalText(120),
  industry: optionalText(120),
  country: optionalText(80),
  teamSize: z.union([z.literal(""), z.enum(TEAM_SIZES)], { error: "Please choose a team size from the list." }),
  goal: optionalText(300),
  budget: optionalText(120),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(3000, "Please keep this under 3,000 characters."),
  callTime: optionalText(160),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export const ENQUIRY_FIELDS = Object.keys(enquirySchema.shape) as EnquiryField[];
