import jwt from 'jsonwebtoken';

export const generateToken = (pauload: object) => {
    return jwt.sign(pauload, process.env.JWT_SECRET as string, { expiresIn: "7d" });
}