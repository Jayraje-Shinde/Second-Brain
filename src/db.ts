import mongoose, { Schema } from "mongoose";
const schema = mongoose.Schema;
const objectId = Schema.ObjectId;

const userSchema = new schema({
	username: { type: 'string', unique: true, trim: true },
	email: { type: 'string', lowercase: true, required: true, unique: true },
	password: { type: "string", required: true, length: 64 }
});

export const userModel = mongoose.model('users', userSchema);
export const connectstring = "mongodb+srv://zeyraje:Click%402006@cluster0.2c7m1.mongodb.net/secondBrain";


