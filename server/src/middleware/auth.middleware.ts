import { Request, NextFunction, Response } from "express"
import jwt from "jsonwebtoken";

export interface authRequest extends Request {
    user?: any
}

export const protect = (req: authRequest, res: Response, next: NextFunction) => {
    try {
        const authHeaders = req.headers.authorization;

        if (!authHeaders || !authHeaders.startsWith("Bearer")) {
            return res.status(401).json({ message: "Not authorized" })
        }
        const token = authHeaders.split(" ")[1];
        const decode = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as any;

        req.user = decode;
        next();
    }
    catch (err) {
        return res.status(401).json({ message: "invalid token" })
    }
}