import { z } from 'zod';

const commonFields = {
    name: z.string().trim().min(1),
    email: z.string().trim().toLowerCase().email(),
    phone: z.string().trim().min(8).max(15),
    password: z.string().min(8)
};

//role specific registration schemas
const registerSchema = z.discriminatedUnion('role', [
    z.object({
        ...commonFields,
        role: z.literal('customer'),
        address: z.string().trim().min(1)
    }).strict(),

    z.object({
        ...commonFields,
        role: z.literal('restaurant'),
        restaurant_name: z.string().trim().min(1),
        address: z.string().trim().min(1)
    }).strict(),

    z.object({
        ...commonFields,
        role: z.literal('rider'),
        vehicle_number: z.string().trim().min(1)
    }).strict()
])

const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email("Invalid Email Address"),
    password: z.string().min(1, "Password must be at 8 characters")
}).strict();

export {
    registerSchema,
    loginSchema
}