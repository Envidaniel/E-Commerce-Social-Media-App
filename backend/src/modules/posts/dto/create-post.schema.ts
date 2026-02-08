import z from "zod";

export const CreatePostSchema = z.object({
    title: z.string().min(3),
    descripiton: z.string().min(10),
    price: z.number().positive(),
    images: z.array(z.string()).min(1),
});

export type CreatePostDto = z.infer<typeof CreatePostSchema>;