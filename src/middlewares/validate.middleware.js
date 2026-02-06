import {ZodError} from 'zod';
export const validate = (schema) => (req, res, next) => {
    try{
        req.body = schema.parse(req.body);
        next();
    }catch (err) {
        console.log("Zero Error:", err);
        if (err instanceof ZodError) {
            return res.status(400).json({
                message: "Validation Error",
                errors: err.issues,
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
        });
    };
}