import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";


export async function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    try {
        const token = await req.cookies?.token;
        if(!token) return res.status(500).json({msg: "User is not authenticated", success: false});

        let decoded;
        decoded =  jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
        
        if (!decoded || !decoded.userId) {
            return res.status(401).clearCookie('token').json({
                message: 'Invalid token. Please log in again.',
                success: false
            });
        }
        req.id = decoded.userId;
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Server Error", success: false})
    }
}