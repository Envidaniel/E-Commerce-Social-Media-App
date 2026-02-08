import { createZodDto } from "nestjs-zod";
import z from "zod";


//create-user.dto.ts

export const CreateUserSchema = z.object({
   
})

export class CreateUserDto extends createZodDto(CreateUserSchema) {}


