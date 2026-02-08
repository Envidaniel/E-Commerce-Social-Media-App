import z from "zod";


export const RegisterSchema = z.object({
    name: z.string().min(2).max(50),
    email: z.string().email(),
    password: z.string().min(8).regex(/[A-Z]/, "must contain at least one uppercase letter").regex(/[0-9]/, "must contain at least one number"),
    city: z.string().min(2),
    phone: z.string().optional(),
});


export type RegisterDto = z.infer<typeof RegisterSchema>;