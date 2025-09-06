import express from "express";
import mongoose from 'mongoose';
import { signin, signup } from './functions.js'
import dotenv from 'dotenv';
dotenv.config();

// connect to database
const connectstring: string = process.env.DB_CONNECTION_STRING!;
try {
	await mongoose.connect(connectstring);
	console.log("connected bruh");
} catch {
	console.log("Cant connect to database")
}
const app = express();
app.use(express.json());

//creating user
app.post('/api/v1/signup', signup);

app.post("/api/v1/signin", signin);

app.listen(process.env.PORT || 3000);