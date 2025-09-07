import express from "express";
import mongoose from 'mongoose';
import { signin, signup, addContent, getContent } from './functions.js'
import { auth } from './middlewares.js'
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


app.post('/api/v1/signup', signup);
app.post("/api/v1/signin", signin);
app.post('/api/v1/content', auth, addContent);
app.get('/api/v1/content', auth, getContent);

app.listen(process.env.PORT || 3000);