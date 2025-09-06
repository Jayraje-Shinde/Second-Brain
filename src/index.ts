import express from "express";
import mongoose from 'mongoose'
import { connectstring, userModel } from './db.js';
import { userObj } from './types.js';
import { hashPassword } from './functions.js';
import dotenv from 'dotenv'

dotenv.config();
// connect to database
try {
	await mongoose.connect(connectstring);
	console.log("connected bruh");
} catch {
	console.log("Cant connect to database")
}

const app = express();
app.use(express.json());

//creating user
app.post('/api/v1/signup', async (req, res) => {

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
});

app.listen(process.env.PORT || 3000);