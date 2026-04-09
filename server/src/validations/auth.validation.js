const { z } = require("zod");

const registerSchema = z.object({
    name: z.string()
        .min(1, "Name is required")
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name must be less than 50 characters")
        .trim(),
    
    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email format")
        .trim()
        .toLowerCase(),
    
    password: z.string()
        .min(1, "Password is required")
        .min(5, "Password must be at least 5 characters")
        .max(100, "Password must be less than 100 characters")
});

const validateRegister = (data) => {
    try {
        const validatedData = registerSchema.parse(data);
        return { success: true, data: validatedData };
    } catch (error) {
        if (error instanceof z.ZodError) {
            const firstError = error.errors && error.errors.length > 0 ? error.errors[0] : null;
            const message = firstError?.message || "Validation failed";
            return { success: false, error: message };
        }
        return { success: false, error: error?.message || "Unknown validation error" };
    }
};

module.exports = {
    registerSchema,
    validateRegister
};
