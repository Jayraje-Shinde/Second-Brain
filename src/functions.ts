import crypto from 'crypto';
import jwt from 'jsonwebtoken'

import { userModel } from './db.js';
import { userObj } from './types.js';
import dotenv from 'dotenv'
dotenv.config();
const jwt_secret: string = process.env.JWT_SECRET_KEY!;
export function hashPassword(password: string) {
	const hash = crypto.createHash('sha256');
	hash.update(password);
	return hash.digest('hex');
}

export async function signup(req: any, res: any) {

	const body = req.body;
	const parsedbody = userObj.safeParse(body);
	if (!parsedbody.success) return res.status(411).json({ error: parsedbody.error });

	const username = req.body.username;
	const email = req.body.email;
	const password = req.body.password;
	const hashedPassword = hashPassword(password);

	try {
		await userModel.create({
			username: username,
			email: email,
			password: hashedPassword
		});
	} catch (error: any) {
		console.log(error);
		return res.status(500).json({ error: error.message });

	}
	res.status(200).send("Successfully signedUP");
}

export async function signin(req: any, res: any) {
	const username = req.body.username;
	const password = hashPassword(req.body.password);

	const user = await userModel.findOne({
		username: username
	});

	if (!user) return res.status(404).send("User not found ");

	if (password === user.password) {
		const payload = {
			objectid: user._id,
			username: username
		}
		const token = jwt.sign(payload, jwt_secret);
		return res.status(200).send({
			"token": token
		});
	}

}