
import { z, type infer } from 'zod';
import type { Request } from 'express';
import { type JwtPayload } from 'jsonwebtoken';

export const userObj = z.object({
	username: z.string().min(3).max(10),
	email: z.email(),
	password: z.string().min(8, "Password Must be at least 8 charcters").max(20, "Password must be at most 20 characters"),

})

export interface AuthenticatedRequest extends Request {
	userID?: string;
}

export interface MyJwtPayload extends JwtPayload {
	userID: string;
}

export type user = z.infer<typeof userObj>;


