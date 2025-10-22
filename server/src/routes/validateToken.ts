import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const validateToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    
    if( !authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'Acceso Denegado'});
    }
    
    const token = authHeader.split(' ')[1]!;

    try {
        const secret = process.env.SECRET_KEY || '3541d0751a846aa4bcca936ada540916';
        const decoded = jwt.verify(token, secret);
        (req as any).user =decoded;
        next()
    } catch (err) {
        console.error(err);
        return res.status(401).json({ msg: 'Token Invalido '})
    }
     
};

export default validateToken;