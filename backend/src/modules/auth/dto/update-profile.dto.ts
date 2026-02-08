import z from "zod";


export const UpdateProfileSchema = z.object({
    name: z.string().min(2).max(50).optional(),
    city: z.string().min(2).optional(),
    phone: z.string().optional(),
    avatar: z.string().url().optional(),
});

export type UpdateProfileDto = z.infer<typeof UpdateProfileSchema>;