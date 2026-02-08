import z from "zod";


export const UserResponseSchema = z.object({
    
});

export type UserResponseDto = z.infer<typeof UserResponseSchema>;