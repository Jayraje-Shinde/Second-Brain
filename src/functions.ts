import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { request, type Request, type Response } from 'express';

import type { AuthenticatedRequest } from './types.js'
import { userModel, contentModel } from './db.js';
import { userObj } from './types.js';
import dotenv from 'dotenv';
import { error } from 'console';
dotenv.config();
const jwt_secret: string = process.env.JWT_SECRET_KEY!;
export function hashPassword(password: string) {
	const hash = crypto.createHash('sha256');
	hash.update(password);
	return hash.digest('hex');
}

export async function signup(req: Request, res: Response) {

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

export async function signin(req: Request, res: Response) {
	const username = req.body.username;
	const password = hashPassword(req.body.password);

	const user = await userModel.findOne({
		username: username
	});

	if (!user) return res.status(403).json({ "Message": "User not found " });

	if (password === user.password) {
		const payload = {
			id: user._id
		}
		const token = jwt.sign(payload, jwt_secret);
		return res.status(200).json({
			"token": token
		});
	}

}


export async function addContent(req: AuthenticatedRequest, res: Response) {


	const title = req.body.title;
	const url = req.body.url;
	const type = req.body.type;
	const tags = req.body.tags;
	const userid = req.userID;
	console.log(userid)

	try {
		await contentModel.create({
			title: title,
			url: url,
			type: type,
			tags: tags,
			userId: userid
		});
		return res.status(200).json({ "message": "Content Added Successfuly" });
	} catch (err) {
		return res.status(500).json({ "message": "Cant add content", "error": err });
	}

}

export async function getContent(req: AuthenticatedRequest, res: Response) {

	const userid = req.userID;
	try {
		const content = await contentModel.find({
			userId: userid
		}).populate("userId", "username");
		return (
			res.status(200).json({
				content
			})
		);
	} catch (err) {
		return res.status(404).json({
			"message": "content not found",
			"error": err
		});
	}


}