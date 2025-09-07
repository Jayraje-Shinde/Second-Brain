
import type { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { AuthenticatedRequest, MyJwtPayload } from './types.js'
import dotenv from 'dotenv';
dotenv.config();

const secret = process.env.JWT_SECRET_KEY;


export function auth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
	const header = req.headers['auth'] as string | undefined;
	if (!header) return res.status(403).json({
		"message": "no auth token found"
	});
	try {
		const decoded = jwt.verify(header, secret as string) as MyJwtPayload;
		req.userID = decoded.id;
		return next();
	} catch (error: any) {
		console.error("Token verification failed:", error.message);
		return res.status(403).json({
			"Message": "Unauthrrised user"
		})
	}




}